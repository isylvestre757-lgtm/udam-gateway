package sn.cmu.udam.web.rest;

import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.TraitementFactG;
import sn.cmu.udam.repository.TraitementFactGRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.TraitementFactG}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class TraitementFactGResource {

    private final Logger log = LoggerFactory.getLogger(TraitementFactGResource.class);

    private static final String ENTITY_NAME = "traitementFactG";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final TraitementFactGRepository traitementFactGRepository;

    public TraitementFactGResource(TraitementFactGRepository traitementFactGRepository) {
        this.traitementFactGRepository = traitementFactGRepository;
    }

    /**
     * {@code POST  /traitement-fact-gs} : Create a new traitementFactG.
     *
     * @param traitementFactG the traitementFactG to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new traitementFactG, or with status {@code 400 (Bad Request)} if the traitementFactG has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/traitement-fact-gs")
    public Mono<ResponseEntity<TraitementFactG>> createTraitementFactG(@RequestBody TraitementFactG traitementFactG)
        throws URISyntaxException {
        log.debug("REST request to save TraitementFactG : {}", traitementFactG);
        if (traitementFactG.getId() != null) {
            throw new BadRequestAlertException("A new traitementFactG cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return traitementFactGRepository
            .save(traitementFactG)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/traitement-fact-gs/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /traitement-fact-gs/:id} : Updates an existing traitementFactG.
     *
     * @param id the id of the traitementFactG to save.
     * @param traitementFactG the traitementFactG to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated traitementFactG,
     * or with status {@code 400 (Bad Request)} if the traitementFactG is not valid,
     * or with status {@code 500 (Internal Server Error)} if the traitementFactG couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/traitement-fact-gs/{id}")
    public Mono<ResponseEntity<TraitementFactG>> updateTraitementFactG(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody TraitementFactG traitementFactG
    ) throws URISyntaxException {
        log.debug("REST request to update TraitementFactG : {}, {}", id, traitementFactG);
        if (traitementFactG.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, traitementFactG.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return traitementFactGRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return traitementFactGRepository
                        .save(traitementFactG)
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
     * {@code PATCH  /traitement-fact-gs/:id} : Partial updates given fields of an existing traitementFactG, field will ignore if it is null
     *
     * @param id the id of the traitementFactG to save.
     * @param traitementFactG the traitementFactG to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated traitementFactG,
     * or with status {@code 400 (Bad Request)} if the traitementFactG is not valid,
     * or with status {@code 404 (Not Found)} if the traitementFactG is not found,
     * or with status {@code 500 (Internal Server Error)} if the traitementFactG couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/traitement-fact-gs/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<TraitementFactG>> partialUpdateTraitementFactG(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody TraitementFactG traitementFactG
    ) throws URISyntaxException {
        log.debug("REST request to partial update TraitementFactG partially : {}, {}", id, traitementFactG);
        if (traitementFactG.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, traitementFactG.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return traitementFactGRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<TraitementFactG> result = traitementFactGRepository
                        .findById(traitementFactG.getId())
                        .map(
                            existingTraitementFactG -> {
                                return existingTraitementFactG;
                            }
                        )
                        .flatMap(traitementFactGRepository::save);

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
     * {@code GET  /traitement-fact-gs} : get all the traitementFactGS.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of traitementFactGS in body.
     */
    @GetMapping("/traitement-fact-gs")
    public Mono<List<TraitementFactG>> getAllTraitementFactGS() {
        log.debug("REST request to get all TraitementFactGS");
        return traitementFactGRepository.findAll().collectList();
    }

    /**
     * {@code GET  /traitement-fact-gs} : get all the traitementFactGS as a stream.
     * @return the {@link Flux} of traitementFactGS.
     */
    @GetMapping(value = "/traitement-fact-gs", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<TraitementFactG> getAllTraitementFactGSAsStream() {
        log.debug("REST request to get all TraitementFactGS as a stream");
        return traitementFactGRepository.findAll();
    }

    /**
     * {@code GET  /traitement-fact-gs/:id} : get the "id" traitementFactG.
     *
     * @param id the id of the traitementFactG to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the traitementFactG, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/traitement-fact-gs/{id}")
    public Mono<ResponseEntity<TraitementFactG>> getTraitementFactG(@PathVariable Long id) {
        log.debug("REST request to get TraitementFactG : {}", id);
        Mono<TraitementFactG> traitementFactG = traitementFactGRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(traitementFactG);
    }

    /**
     * {@code DELETE  /traitement-fact-gs/:id} : delete the "id" traitementFactG.
     *
     * @param id the id of the traitementFactG to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/traitement-fact-gs/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteTraitementFactG(@PathVariable Long id) {
        log.debug("REST request to delete TraitementFactG : {}", id);
        return traitementFactGRepository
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
