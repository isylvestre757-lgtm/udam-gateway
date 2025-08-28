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
import sn.cmu.udam.domain.SaisieFactG;
import sn.cmu.udam.repository.SaisieFactGRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.SaisieFactG}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class SaisieFactGResource {

    private final Logger log = LoggerFactory.getLogger(SaisieFactGResource.class);

    private static final String ENTITY_NAME = "saisieFactG";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SaisieFactGRepository saisieFactGRepository;

    public SaisieFactGResource(SaisieFactGRepository saisieFactGRepository) {
        this.saisieFactGRepository = saisieFactGRepository;
    }

    /**
     * {@code POST  /saisie-fact-gs} : Create a new saisieFactG.
     *
     * @param saisieFactG the saisieFactG to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new saisieFactG, or with status {@code 400 (Bad Request)} if the saisieFactG has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/saisie-fact-gs")
    public Mono<ResponseEntity<SaisieFactG>> createSaisieFactG(@RequestBody SaisieFactG saisieFactG) throws URISyntaxException {
        log.debug("REST request to save SaisieFactG : {}", saisieFactG);
        if (saisieFactG.getId() != null) {
            throw new BadRequestAlertException("A new saisieFactG cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return saisieFactGRepository
            .save(saisieFactG)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/saisie-fact-gs/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /saisie-fact-gs/:id} : Updates an existing saisieFactG.
     *
     * @param id the id of the saisieFactG to save.
     * @param saisieFactG the saisieFactG to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated saisieFactG,
     * or with status {@code 400 (Bad Request)} if the saisieFactG is not valid,
     * or with status {@code 500 (Internal Server Error)} if the saisieFactG couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/saisie-fact-gs/{id}")
    public Mono<ResponseEntity<SaisieFactG>> updateSaisieFactG(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody SaisieFactG saisieFactG
    ) throws URISyntaxException {
        log.debug("REST request to update SaisieFactG : {}, {}", id, saisieFactG);
        if (saisieFactG.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, saisieFactG.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return saisieFactGRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return saisieFactGRepository
                        .save(saisieFactG)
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
     * {@code PATCH  /saisie-fact-gs/:id} : Partial updates given fields of an existing saisieFactG, field will ignore if it is null
     *
     * @param id the id of the saisieFactG to save.
     * @param saisieFactG the saisieFactG to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated saisieFactG,
     * or with status {@code 400 (Bad Request)} if the saisieFactG is not valid,
     * or with status {@code 404 (Not Found)} if the saisieFactG is not found,
     * or with status {@code 500 (Internal Server Error)} if the saisieFactG couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/saisie-fact-gs/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<SaisieFactG>> partialUpdateSaisieFactG(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody SaisieFactG saisieFactG
    ) throws URISyntaxException {
        log.debug("REST request to partial update SaisieFactG partially : {}, {}", id, saisieFactG);
        if (saisieFactG.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, saisieFactG.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return saisieFactGRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<SaisieFactG> result = saisieFactGRepository
                        .findById(saisieFactG.getId())
                        .map(
                            existingSaisieFactG -> {
                                return existingSaisieFactG;
                            }
                        )
                        .flatMap(saisieFactGRepository::save);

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
     * {@code GET  /saisie-fact-gs} : get all the saisieFactGS.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of saisieFactGS in body.
     */
    @GetMapping("/saisie-fact-gs")
    public Mono<List<SaisieFactG>> getAllSaisieFactGS() {
        log.debug("REST request to get all SaisieFactGS");
        return saisieFactGRepository.findAll().collectList();
    }

    /**
     * {@code GET  /saisie-fact-gs} : get all the saisieFactGS as a stream.
     * @return the {@link Flux} of saisieFactGS.
     */
    @GetMapping(value = "/saisie-fact-gs", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<SaisieFactG> getAllSaisieFactGSAsStream() {
        log.debug("REST request to get all SaisieFactGS as a stream");
        return saisieFactGRepository.findAll();
    }

    /**
     * {@code GET  /saisie-fact-gs/:id} : get the "id" saisieFactG.
     *
     * @param id the id of the saisieFactG to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the saisieFactG, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/saisie-fact-gs/{id}")
    public Mono<ResponseEntity<SaisieFactG>> getSaisieFactG(@PathVariable Long id) {
        log.debug("REST request to get SaisieFactG : {}", id);
        Mono<SaisieFactG> saisieFactG = saisieFactGRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(saisieFactG);
    }

    /**
     * {@code DELETE  /saisie-fact-gs/:id} : delete the "id" saisieFactG.
     *
     * @param id the id of the saisieFactG to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/saisie-fact-gs/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteSaisieFactG(@PathVariable Long id) {
        log.debug("REST request to delete SaisieFactG : {}", id);
        return saisieFactGRepository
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
