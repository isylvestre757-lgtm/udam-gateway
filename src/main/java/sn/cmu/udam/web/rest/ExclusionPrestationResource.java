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
import sn.cmu.udam.domain.ExclusionPrestation;
import sn.cmu.udam.repository.ExclusionPrestationRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.PaginationUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.ExclusionPrestation}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class ExclusionPrestationResource {

    private final Logger log = LoggerFactory.getLogger(ExclusionPrestationResource.class);

    private static final String ENTITY_NAME = "exclusionPrestation";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final ExclusionPrestationRepository exclusionPrestationRepository;

    public ExclusionPrestationResource(ExclusionPrestationRepository exclusionPrestationRepository) {
        this.exclusionPrestationRepository = exclusionPrestationRepository;
    }

    /**
     * {@code POST  /exclusion-prestations} : Create a new exclusionPrestation.
     *
     * @param exclusionPrestation the exclusionPrestation to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new exclusionPrestation, or with status {@code 400 (Bad Request)} if the exclusionPrestation has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/exclusion-prestations")
    public Mono<ResponseEntity<ExclusionPrestation>> createExclusionPrestation(@RequestBody ExclusionPrestation exclusionPrestation)
        throws URISyntaxException {
        log.debug("REST request to save ExclusionPrestation : {}", exclusionPrestation);
        if (exclusionPrestation.getId() != null) {
            throw new BadRequestAlertException("A new exclusionPrestation cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return exclusionPrestationRepository
            .save(exclusionPrestation)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/exclusion-prestations/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /exclusion-prestations/:id} : Updates an existing exclusionPrestation.
     *
     * @param id the id of the exclusionPrestation to save.
     * @param exclusionPrestation the exclusionPrestation to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated exclusionPrestation,
     * or with status {@code 400 (Bad Request)} if the exclusionPrestation is not valid,
     * or with status {@code 500 (Internal Server Error)} if the exclusionPrestation couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/exclusion-prestations/{id}")
    public Mono<ResponseEntity<ExclusionPrestation>> updateExclusionPrestation(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ExclusionPrestation exclusionPrestation
    ) throws URISyntaxException {
        log.debug("REST request to update ExclusionPrestation : {}, {}", id, exclusionPrestation);
        if (exclusionPrestation.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, exclusionPrestation.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return exclusionPrestationRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return exclusionPrestationRepository
                        .save(exclusionPrestation)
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
     * {@code PATCH  /exclusion-prestations/:id} : Partial updates given fields of an existing exclusionPrestation, field will ignore if it is null
     *
     * @param id the id of the exclusionPrestation to save.
     * @param exclusionPrestation the exclusionPrestation to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated exclusionPrestation,
     * or with status {@code 400 (Bad Request)} if the exclusionPrestation is not valid,
     * or with status {@code 404 (Not Found)} if the exclusionPrestation is not found,
     * or with status {@code 500 (Internal Server Error)} if the exclusionPrestation couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/exclusion-prestations/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<ExclusionPrestation>> partialUpdateExclusionPrestation(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ExclusionPrestation exclusionPrestation
    ) throws URISyntaxException {
        log.debug("REST request to partial update ExclusionPrestation partially : {}, {}", id, exclusionPrestation);
        if (exclusionPrestation.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, exclusionPrestation.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return exclusionPrestationRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<ExclusionPrestation> result = exclusionPrestationRepository
                        .findById(exclusionPrestation.getId())
                        .map(
                            existingExclusionPrestation -> {
                                return existingExclusionPrestation;
                            }
                        )
                        .flatMap(exclusionPrestationRepository::save);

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
     * {@code GET  /exclusion-prestations} : get all the exclusionPrestations.
     *
     * @param pageable the pagination information.
     * @param request a {@link ServerHttpRequest} request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of exclusionPrestations in body.
     */
    @GetMapping("/exclusion-prestations")
    public Mono<ResponseEntity<List<ExclusionPrestation>>> getAllExclusionPrestations(Pageable pageable, ServerHttpRequest request) {
        log.debug("REST request to get a page of ExclusionPrestations");
        return exclusionPrestationRepository
            .count()
            .zipWith(exclusionPrestationRepository.findAllBy(pageable).collectList())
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
     * {@code GET  /exclusion-prestations/:id} : get the "id" exclusionPrestation.
     *
     * @param id the id of the exclusionPrestation to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the exclusionPrestation, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/exclusion-prestations/{id}")
    public Mono<ResponseEntity<ExclusionPrestation>> getExclusionPrestation(@PathVariable Long id) {
        log.debug("REST request to get ExclusionPrestation : {}", id);
        Mono<ExclusionPrestation> exclusionPrestation = exclusionPrestationRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(exclusionPrestation);
    }

    /**
     * {@code DELETE  /exclusion-prestations/:id} : delete the "id" exclusionPrestation.
     *
     * @param id the id of the exclusionPrestation to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/exclusion-prestations/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteExclusionPrestation(@PathVariable Long id) {
        log.debug("REST request to delete ExclusionPrestation : {}", id);
        return exclusionPrestationRepository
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
