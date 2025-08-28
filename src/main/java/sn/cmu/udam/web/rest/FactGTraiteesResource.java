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
import sn.cmu.udam.domain.FactGTraitees;
import sn.cmu.udam.repository.FactGTraiteesRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.FactGTraitees}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class FactGTraiteesResource {

    private final Logger log = LoggerFactory.getLogger(FactGTraiteesResource.class);

    private static final String ENTITY_NAME = "factGTraitees";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final FactGTraiteesRepository factGTraiteesRepository;

    public FactGTraiteesResource(FactGTraiteesRepository factGTraiteesRepository) {
        this.factGTraiteesRepository = factGTraiteesRepository;
    }

    /**
     * {@code POST  /fact-g-traitees} : Create a new factGTraitees.
     *
     * @param factGTraitees the factGTraitees to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new factGTraitees, or with status {@code 400 (Bad Request)} if the factGTraitees has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/fact-g-traitees")
    public Mono<ResponseEntity<FactGTraitees>> createFactGTraitees(@RequestBody FactGTraitees factGTraitees) throws URISyntaxException {
        log.debug("REST request to save FactGTraitees : {}", factGTraitees);
        if (factGTraitees.getId() != null) {
            throw new BadRequestAlertException("A new factGTraitees cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return factGTraiteesRepository
            .save(factGTraitees)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/fact-g-traitees/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /fact-g-traitees/:id} : Updates an existing factGTraitees.
     *
     * @param id the id of the factGTraitees to save.
     * @param factGTraitees the factGTraitees to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated factGTraitees,
     * or with status {@code 400 (Bad Request)} if the factGTraitees is not valid,
     * or with status {@code 500 (Internal Server Error)} if the factGTraitees couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/fact-g-traitees/{id}")
    public Mono<ResponseEntity<FactGTraitees>> updateFactGTraitees(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FactGTraitees factGTraitees
    ) throws URISyntaxException {
        log.debug("REST request to update FactGTraitees : {}, {}", id, factGTraitees);
        if (factGTraitees.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, factGTraitees.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return factGTraiteesRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return factGTraiteesRepository
                        .save(factGTraitees)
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
     * {@code PATCH  /fact-g-traitees/:id} : Partial updates given fields of an existing factGTraitees, field will ignore if it is null
     *
     * @param id the id of the factGTraitees to save.
     * @param factGTraitees the factGTraitees to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated factGTraitees,
     * or with status {@code 400 (Bad Request)} if the factGTraitees is not valid,
     * or with status {@code 404 (Not Found)} if the factGTraitees is not found,
     * or with status {@code 500 (Internal Server Error)} if the factGTraitees couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/fact-g-traitees/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<FactGTraitees>> partialUpdateFactGTraitees(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FactGTraitees factGTraitees
    ) throws URISyntaxException {
        log.debug("REST request to partial update FactGTraitees partially : {}, {}", id, factGTraitees);
        if (factGTraitees.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, factGTraitees.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return factGTraiteesRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<FactGTraitees> result = factGTraiteesRepository
                        .findById(factGTraitees.getId())
                        .map(
                            existingFactGTraitees -> {
                                return existingFactGTraitees;
                            }
                        )
                        .flatMap(factGTraiteesRepository::save);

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
     * {@code GET  /fact-g-traitees} : get all the factGTraitees.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of factGTraitees in body.
     */
    @GetMapping("/fact-g-traitees")
    public Mono<List<FactGTraitees>> getAllFactGTraitees() {
        log.debug("REST request to get all FactGTraitees");
        return factGTraiteesRepository.findAll().collectList();
    }

    /**
     * {@code GET  /fact-g-traitees} : get all the factGTraitees as a stream.
     * @return the {@link Flux} of factGTraitees.
     */
    @GetMapping(value = "/fact-g-traitees", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<FactGTraitees> getAllFactGTraiteesAsStream() {
        log.debug("REST request to get all FactGTraitees as a stream");
        return factGTraiteesRepository.findAll();
    }

    /**
     * {@code GET  /fact-g-traitees/:id} : get the "id" factGTraitees.
     *
     * @param id the id of the factGTraitees to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the factGTraitees, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/fact-g-traitees/{id}")
    public Mono<ResponseEntity<FactGTraitees>> getFactGTraitees(@PathVariable Long id) {
        log.debug("REST request to get FactGTraitees : {}", id);
        Mono<FactGTraitees> factGTraitees = factGTraiteesRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(factGTraitees);
    }

    /**
     * {@code DELETE  /fact-g-traitees/:id} : delete the "id" factGTraitees.
     *
     * @param id the id of the factGTraitees to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/fact-g-traitees/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteFactGTraitees(@PathVariable Long id) {
        log.debug("REST request to delete FactGTraitees : {}", id);
        return factGTraiteesRepository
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
