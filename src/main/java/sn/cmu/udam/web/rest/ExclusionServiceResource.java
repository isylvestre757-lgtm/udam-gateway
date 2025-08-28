package sn.cmu.udam.web.rest;

import java.net.URI;
import java.net.URISyntaxException;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriComponentsBuilder;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.ExclusionService;
import sn.cmu.udam.repository.ExclusionServiceRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.PaginationUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.ExclusionService}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class ExclusionServiceResource {

    private final Logger log = LoggerFactory.getLogger(ExclusionServiceResource.class);

    private static final String ENTITY_NAME = "exclusionService";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final ExclusionServiceRepository exclusionServiceRepository;

    public ExclusionServiceResource(ExclusionServiceRepository exclusionServiceRepository) {
        this.exclusionServiceRepository = exclusionServiceRepository;
    }

    /**
     * {@code POST  /exclusion-services} : Create a new exclusionService.
     *
     * @param exclusionService the exclusionService to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new exclusionService, or with status {@code 400 (Bad Request)} if the exclusionService has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/exclusion-services")
    public Mono<ResponseEntity<ExclusionService>> createExclusionService(@RequestBody ExclusionService exclusionService)
        throws URISyntaxException {
        log.debug("REST request to save ExclusionService : {}", exclusionService);
        if (exclusionService.getId() != null) {
            throw new BadRequestAlertException("A new exclusionService cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return exclusionServiceRepository
            .save(exclusionService)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/exclusion-services/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /exclusion-services/:id} : Updates an existing exclusionService.
     *
     * @param id the id of the exclusionService to save.
     * @param exclusionService the exclusionService to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated exclusionService,
     * or with status {@code 400 (Bad Request)} if the exclusionService is not valid,
     * or with status {@code 500 (Internal Server Error)} if the exclusionService couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/exclusion-services/{id}")
    public Mono<ResponseEntity<ExclusionService>> updateExclusionService(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ExclusionService exclusionService
    ) throws URISyntaxException {
        log.debug("REST request to update ExclusionService : {}, {}", id, exclusionService);
        if (exclusionService.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, exclusionService.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return exclusionServiceRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return exclusionServiceRepository
                        .save(exclusionService)
                        .switchIfEmpty(Mono.error(new ResponseStatusException(HttpStatus.NOT_FOUND)))
                        .map(
                            result ->
                                ResponseEntity
                                    .ok()
                                    .headers(
                                        HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, result.getId().toString())
                                    )
                                    .body(result)
                        );
                }
            );
    }

    /**
     * {@code PATCH  /exclusion-services/:id} : Partial updates given fields of an existing exclusionService, field will ignore if it is null
     *
     * @param id the id of the exclusionService to save.
     * @param exclusionService the exclusionService to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated exclusionService,
     * or with status {@code 400 (Bad Request)} if the exclusionService is not valid,
     * or with status {@code 404 (Not Found)} if the exclusionService is not found,
     * or with status {@code 500 (Internal Server Error)} if the exclusionService couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/exclusion-services/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<ExclusionService>> partialUpdateExclusionService(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ExclusionService exclusionService
    ) throws URISyntaxException {
        log.debug("REST request to partial update ExclusionService partially : {}, {}", id, exclusionService);
        if (exclusionService.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, exclusionService.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return exclusionServiceRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<ExclusionService> result = exclusionServiceRepository
                        .findById(exclusionService.getId())
                        .map(
                            existingExclusionService -> {
                                return existingExclusionService;
                            }
                        )
                        .flatMap(exclusionServiceRepository::save);

                    return result
                        .switchIfEmpty(Mono.error(new ResponseStatusException(HttpStatus.NOT_FOUND)))
                        .map(
                            res ->
                                ResponseEntity
                                    .ok()
                                    .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, res.getId().toString()))
                                    .body(res)
                        );
                }
            );
    }

    /**
     * {@code GET  /exclusion-services} : get all the exclusionServices.
     *
     * @param pageable the pagination information.
     * @param request a {@link ServerHttpRequest} request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of exclusionServices in body.
     */
    @GetMapping("/exclusion-services")
    public Mono<ResponseEntity<List<ExclusionService>>> getAllExclusionServices(Pageable pageable, ServerHttpRequest request) {
        log.debug("REST request to get a page of ExclusionServices");
        return exclusionServiceRepository
            .count()
            .zipWith(exclusionServiceRepository.findAllBy(pageable).collectList())
            .map(
                countWithEntities -> {
                    return ResponseEntity
                        .ok()
                        .headers(
                            PaginationUtil.generatePaginationHttpHeaders(
                                UriComponentsBuilder.fromHttpRequest(request),
                                new PageImpl<>(countWithEntities.getT2(), pageable, countWithEntities.getT1())
                            )
                        )
                        .body(countWithEntities.getT2());
                }
            );
    }

    /**
     * {@code GET  /exclusion-services/:id} : get the "id" exclusionService.
     *
     * @param id the id of the exclusionService to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the exclusionService, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/exclusion-services/{id}")
    public Mono<ResponseEntity<ExclusionService>> getExclusionService(@PathVariable Long id) {
        log.debug("REST request to get ExclusionService : {}", id);
        Mono<ExclusionService> exclusionService = exclusionServiceRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(exclusionService);
    }

    /**
     * {@code DELETE  /exclusion-services/:id} : delete the "id" exclusionService.
     *
     * @param id the id of the exclusionService to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/exclusion-services/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteExclusionService(@PathVariable Long id) {
        log.debug("REST request to delete ExclusionService : {}", id);
        return exclusionServiceRepository
            .deleteById(id)
            .map(
                result ->
                    ResponseEntity
                        .noContent()
                        .headers(HeaderUtil.createEntityDeletionAlert(applicationName, true, ENTITY_NAME, id.toString()))
                        .build()
            );
    }
}
