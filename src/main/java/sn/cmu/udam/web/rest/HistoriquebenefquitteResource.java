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
import sn.cmu.udam.domain.Historiquebenefquitte;
import sn.cmu.udam.repository.HistoriquebenefquitteRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.Historiquebenefquitte}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class HistoriquebenefquitteResource {

    private final Logger log = LoggerFactory.getLogger(HistoriquebenefquitteResource.class);

    private static final String ENTITY_NAME = "historiquebenefquitte";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final HistoriquebenefquitteRepository historiquebenefquitteRepository;

    public HistoriquebenefquitteResource(HistoriquebenefquitteRepository historiquebenefquitteRepository) {
        this.historiquebenefquitteRepository = historiquebenefquitteRepository;
    }

    /**
     * {@code POST  /historiquebenefquittes} : Create a new historiquebenefquitte.
     *
     * @param historiquebenefquitte the historiquebenefquitte to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new historiquebenefquitte, or with status {@code 400 (Bad Request)} if the historiquebenefquitte has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/historiquebenefquittes")
    public Mono<ResponseEntity<Historiquebenefquitte>> createHistoriquebenefquitte(
        @RequestBody Historiquebenefquitte historiquebenefquitte
    ) throws URISyntaxException {
        log.debug("REST request to save Historiquebenefquitte : {}", historiquebenefquitte);
        if (historiquebenefquitte.getId() != null) {
            throw new BadRequestAlertException("A new historiquebenefquitte cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return historiquebenefquitteRepository
            .save(historiquebenefquitte)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/historiquebenefquittes/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /historiquebenefquittes/:id} : Updates an existing historiquebenefquitte.
     *
     * @param id the id of the historiquebenefquitte to save.
     * @param historiquebenefquitte the historiquebenefquitte to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated historiquebenefquitte,
     * or with status {@code 400 (Bad Request)} if the historiquebenefquitte is not valid,
     * or with status {@code 500 (Internal Server Error)} if the historiquebenefquitte couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/historiquebenefquittes/{id}")
    public Mono<ResponseEntity<Historiquebenefquitte>> updateHistoriquebenefquitte(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Historiquebenefquitte historiquebenefquitte
    ) throws URISyntaxException {
        log.debug("REST request to update Historiquebenefquitte : {}, {}", id, historiquebenefquitte);
        if (historiquebenefquitte.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, historiquebenefquitte.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return historiquebenefquitteRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return historiquebenefquitteRepository
                        .save(historiquebenefquitte)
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
     * {@code PATCH  /historiquebenefquittes/:id} : Partial updates given fields of an existing historiquebenefquitte, field will ignore if it is null
     *
     * @param id the id of the historiquebenefquitte to save.
     * @param historiquebenefquitte the historiquebenefquitte to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated historiquebenefquitte,
     * or with status {@code 400 (Bad Request)} if the historiquebenefquitte is not valid,
     * or with status {@code 404 (Not Found)} if the historiquebenefquitte is not found,
     * or with status {@code 500 (Internal Server Error)} if the historiquebenefquitte couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/historiquebenefquittes/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<Historiquebenefquitte>> partialUpdateHistoriquebenefquitte(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Historiquebenefquitte historiquebenefquitte
    ) throws URISyntaxException {
        log.debug("REST request to partial update Historiquebenefquitte partially : {}, {}", id, historiquebenefquitte);
        if (historiquebenefquitte.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, historiquebenefquitte.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return historiquebenefquitteRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<Historiquebenefquitte> result = historiquebenefquitteRepository
                        .findById(historiquebenefquitte.getId())
                        .map(
                            existingHistoriquebenefquitte -> {
                                return existingHistoriquebenefquitte;
                            }
                        )
                        .flatMap(historiquebenefquitteRepository::save);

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
     * {@code GET  /historiquebenefquittes} : get all the historiquebenefquittes.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of historiquebenefquittes in body.
     */
    @GetMapping("/historiquebenefquittes")
    public Mono<List<Historiquebenefquitte>> getAllHistoriquebenefquittes() {
        log.debug("REST request to get all Historiquebenefquittes");
        return historiquebenefquitteRepository.findAll().collectList();
    }

    /**
     * {@code GET  /historiquebenefquittes} : get all the historiquebenefquittes as a stream.
     * @return the {@link Flux} of historiquebenefquittes.
     */
    @GetMapping(value = "/historiquebenefquittes", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<Historiquebenefquitte> getAllHistoriquebenefquittesAsStream() {
        log.debug("REST request to get all Historiquebenefquittes as a stream");
        return historiquebenefquitteRepository.findAll();
    }

    /**
     * {@code GET  /historiquebenefquittes/:id} : get the "id" historiquebenefquitte.
     *
     * @param id the id of the historiquebenefquitte to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the historiquebenefquitte, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/historiquebenefquittes/{id}")
    public Mono<ResponseEntity<Historiquebenefquitte>> getHistoriquebenefquitte(@PathVariable Long id) {
        log.debug("REST request to get Historiquebenefquitte : {}", id);
        Mono<Historiquebenefquitte> historiquebenefquitte = historiquebenefquitteRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(historiquebenefquitte);
    }

    /**
     * {@code DELETE  /historiquebenefquittes/:id} : delete the "id" historiquebenefquitte.
     *
     * @param id the id of the historiquebenefquitte to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/historiquebenefquittes/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteHistoriquebenefquitte(@PathVariable Long id) {
        log.debug("REST request to delete Historiquebenefquitte : {}", id);
        return historiquebenefquitteRepository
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
