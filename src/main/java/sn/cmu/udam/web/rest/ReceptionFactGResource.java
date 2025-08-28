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
import sn.cmu.udam.domain.ReceptionFactG;
import sn.cmu.udam.repository.ReceptionFactGRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.ReceptionFactG}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class ReceptionFactGResource {

    private final Logger log = LoggerFactory.getLogger(ReceptionFactGResource.class);

    private static final String ENTITY_NAME = "receptionFactG";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final ReceptionFactGRepository receptionFactGRepository;

    public ReceptionFactGResource(ReceptionFactGRepository receptionFactGRepository) {
        this.receptionFactGRepository = receptionFactGRepository;
    }

    /**
     * {@code POST  /reception-fact-gs} : Create a new receptionFactG.
     *
     * @param receptionFactG the receptionFactG to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new receptionFactG, or with status {@code 400 (Bad Request)} if the receptionFactG has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/reception-fact-gs")
    public Mono<ResponseEntity<ReceptionFactG>> createReceptionFactG(@RequestBody ReceptionFactG receptionFactG) throws URISyntaxException {
        log.debug("REST request to save ReceptionFactG : {}", receptionFactG);
        if (receptionFactG.getId() != null) {
            throw new BadRequestAlertException("A new receptionFactG cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return receptionFactGRepository
            .save(receptionFactG)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/reception-fact-gs/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /reception-fact-gs/:id} : Updates an existing receptionFactG.
     *
     * @param id the id of the receptionFactG to save.
     * @param receptionFactG the receptionFactG to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated receptionFactG,
     * or with status {@code 400 (Bad Request)} if the receptionFactG is not valid,
     * or with status {@code 500 (Internal Server Error)} if the receptionFactG couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/reception-fact-gs/{id}")
    public Mono<ResponseEntity<ReceptionFactG>> updateReceptionFactG(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ReceptionFactG receptionFactG
    ) throws URISyntaxException {
        log.debug("REST request to update ReceptionFactG : {}, {}", id, receptionFactG);
        if (receptionFactG.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, receptionFactG.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return receptionFactGRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return receptionFactGRepository
                        .save(receptionFactG)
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
     * {@code PATCH  /reception-fact-gs/:id} : Partial updates given fields of an existing receptionFactG, field will ignore if it is null
     *
     * @param id the id of the receptionFactG to save.
     * @param receptionFactG the receptionFactG to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated receptionFactG,
     * or with status {@code 400 (Bad Request)} if the receptionFactG is not valid,
     * or with status {@code 404 (Not Found)} if the receptionFactG is not found,
     * or with status {@code 500 (Internal Server Error)} if the receptionFactG couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/reception-fact-gs/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<ReceptionFactG>> partialUpdateReceptionFactG(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ReceptionFactG receptionFactG
    ) throws URISyntaxException {
        log.debug("REST request to partial update ReceptionFactG partially : {}, {}", id, receptionFactG);
        if (receptionFactG.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, receptionFactG.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return receptionFactGRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<ReceptionFactG> result = receptionFactGRepository
                        .findById(receptionFactG.getId())
                        .map(
                            existingReceptionFactG -> {
                                return existingReceptionFactG;
                            }
                        )
                        .flatMap(receptionFactGRepository::save);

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
     * {@code GET  /reception-fact-gs} : get all the receptionFactGS.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of receptionFactGS in body.
     */
    @GetMapping("/reception-fact-gs")
    public Mono<List<ReceptionFactG>> getAllReceptionFactGS() {
        log.debug("REST request to get all ReceptionFactGS");
        return receptionFactGRepository.findAll().collectList();
    }

    /**
     * {@code GET  /reception-fact-gs} : get all the receptionFactGS as a stream.
     * @return the {@link Flux} of receptionFactGS.
     */
    @GetMapping(value = "/reception-fact-gs", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<ReceptionFactG> getAllReceptionFactGSAsStream() {
        log.debug("REST request to get all ReceptionFactGS as a stream");
        return receptionFactGRepository.findAll();
    }

    /**
     * {@code GET  /reception-fact-gs/:id} : get the "id" receptionFactG.
     *
     * @param id the id of the receptionFactG to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the receptionFactG, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/reception-fact-gs/{id}")
    public Mono<ResponseEntity<ReceptionFactG>> getReceptionFactG(@PathVariable Long id) {
        log.debug("REST request to get ReceptionFactG : {}", id);
        Mono<ReceptionFactG> receptionFactG = receptionFactGRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(receptionFactG);
    }

    /**
     * {@code DELETE  /reception-fact-gs/:id} : delete the "id" receptionFactG.
     *
     * @param id the id of the receptionFactG to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/reception-fact-gs/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteReceptionFactG(@PathVariable Long id) {
        log.debug("REST request to delete ReceptionFactG : {}", id);
        return receptionFactGRepository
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
