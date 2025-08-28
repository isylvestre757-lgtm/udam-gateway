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
import sn.cmu.udam.domain.ConvensionPaquetServiceOffert;
import sn.cmu.udam.repository.ConvensionPaquetServiceOffertRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.PaginationUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.ConvensionPaquetServiceOffert}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class ConvensionPaquetServiceOffertResource {

    private final Logger log = LoggerFactory.getLogger(ConvensionPaquetServiceOffertResource.class);

    private static final String ENTITY_NAME = "convensionPaquetServiceOffert";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final ConvensionPaquetServiceOffertRepository convensionPaquetServiceOffertRepository;

    public ConvensionPaquetServiceOffertResource(ConvensionPaquetServiceOffertRepository convensionPaquetServiceOffertRepository) {
        this.convensionPaquetServiceOffertRepository = convensionPaquetServiceOffertRepository;
    }

    /**
     * {@code POST  /convension-paquet-service-offerts} : Create a new convensionPaquetServiceOffert.
     *
     * @param convensionPaquetServiceOffert the convensionPaquetServiceOffert to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new convensionPaquetServiceOffert, or with status {@code 400 (Bad Request)} if the convensionPaquetServiceOffert has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/convension-paquet-service-offerts")
    public Mono<ResponseEntity<ConvensionPaquetServiceOffert>> createConvensionPaquetServiceOffert(
        @RequestBody ConvensionPaquetServiceOffert convensionPaquetServiceOffert
    ) throws URISyntaxException {
        log.debug("REST request to save ConvensionPaquetServiceOffert : {}", convensionPaquetServiceOffert);
        if (convensionPaquetServiceOffert.getId() != null) {
            throw new BadRequestAlertException("A new convensionPaquetServiceOffert cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return convensionPaquetServiceOffertRepository
            .save(convensionPaquetServiceOffert)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/convension-paquet-service-offerts/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /convension-paquet-service-offerts/:id} : Updates an existing convensionPaquetServiceOffert.
     *
     * @param id the id of the convensionPaquetServiceOffert to save.
     * @param convensionPaquetServiceOffert the convensionPaquetServiceOffert to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated convensionPaquetServiceOffert,
     * or with status {@code 400 (Bad Request)} if the convensionPaquetServiceOffert is not valid,
     * or with status {@code 500 (Internal Server Error)} if the convensionPaquetServiceOffert couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/convension-paquet-service-offerts/{id}")
    public Mono<ResponseEntity<ConvensionPaquetServiceOffert>> updateConvensionPaquetServiceOffert(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ConvensionPaquetServiceOffert convensionPaquetServiceOffert
    ) throws URISyntaxException {
        log.debug("REST request to update ConvensionPaquetServiceOffert : {}, {}", id, convensionPaquetServiceOffert);
        if (convensionPaquetServiceOffert.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, convensionPaquetServiceOffert.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return convensionPaquetServiceOffertRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return convensionPaquetServiceOffertRepository
                        .save(convensionPaquetServiceOffert)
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
     * {@code PATCH  /convension-paquet-service-offerts/:id} : Partial updates given fields of an existing convensionPaquetServiceOffert, field will ignore if it is null
     *
     * @param id the id of the convensionPaquetServiceOffert to save.
     * @param convensionPaquetServiceOffert the convensionPaquetServiceOffert to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated convensionPaquetServiceOffert,
     * or with status {@code 400 (Bad Request)} if the convensionPaquetServiceOffert is not valid,
     * or with status {@code 404 (Not Found)} if the convensionPaquetServiceOffert is not found,
     * or with status {@code 500 (Internal Server Error)} if the convensionPaquetServiceOffert couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/convension-paquet-service-offerts/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<ConvensionPaquetServiceOffert>> partialUpdateConvensionPaquetServiceOffert(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ConvensionPaquetServiceOffert convensionPaquetServiceOffert
    ) throws URISyntaxException {
        log.debug("REST request to partial update ConvensionPaquetServiceOffert partially : {}, {}", id, convensionPaquetServiceOffert);
        if (convensionPaquetServiceOffert.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, convensionPaquetServiceOffert.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return convensionPaquetServiceOffertRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<ConvensionPaquetServiceOffert> result = convensionPaquetServiceOffertRepository
                        .findById(convensionPaquetServiceOffert.getId())
                        .map(
                            existingConvensionPaquetServiceOffert -> {
                                return existingConvensionPaquetServiceOffert;
                            }
                        )
                        .flatMap(convensionPaquetServiceOffertRepository::save);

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
     * {@code GET  /convension-paquet-service-offerts} : get all the convensionPaquetServiceOfferts.
     *
     * @param pageable the pagination information.
     * @param request a {@link ServerHttpRequest} request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of convensionPaquetServiceOfferts in body.
     */
    @GetMapping("/convension-paquet-service-offerts")
    public Mono<ResponseEntity<List<ConvensionPaquetServiceOffert>>> getAllConvensionPaquetServiceOfferts(
        Pageable pageable,
        ServerHttpRequest request
    ) {
        log.debug("REST request to get a page of ConvensionPaquetServiceOfferts");
        return convensionPaquetServiceOffertRepository
            .count()
            .zipWith(convensionPaquetServiceOffertRepository.findAllBy(pageable).collectList())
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
     * {@code GET  /convension-paquet-service-offerts/:id} : get the "id" convensionPaquetServiceOffert.
     *
     * @param id the id of the convensionPaquetServiceOffert to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the convensionPaquetServiceOffert, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/convension-paquet-service-offerts/{id}")
    public Mono<ResponseEntity<ConvensionPaquetServiceOffert>> getConvensionPaquetServiceOffert(@PathVariable Long id) {
        log.debug("REST request to get ConvensionPaquetServiceOffert : {}", id);
        Mono<ConvensionPaquetServiceOffert> convensionPaquetServiceOffert = convensionPaquetServiceOffertRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(convensionPaquetServiceOffert);
    }

    /**
     * {@code DELETE  /convension-paquet-service-offerts/:id} : delete the "id" convensionPaquetServiceOffert.
     *
     * @param id the id of the convensionPaquetServiceOffert to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/convension-paquet-service-offerts/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteConvensionPaquetServiceOffert(@PathVariable Long id) {
        log.debug("REST request to delete ConvensionPaquetServiceOffert : {}", id);
        return convensionPaquetServiceOffertRepository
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
