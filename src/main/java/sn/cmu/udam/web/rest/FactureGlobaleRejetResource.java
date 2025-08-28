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
import sn.cmu.udam.domain.FactureGlobaleRejet;
import sn.cmu.udam.repository.FactureGlobaleRejetRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.FactureGlobaleRejet}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class FactureGlobaleRejetResource {

    private final Logger log = LoggerFactory.getLogger(FactureGlobaleRejetResource.class);

    private static final String ENTITY_NAME = "factureGlobaleRejet";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final FactureGlobaleRejetRepository factureGlobaleRejetRepository;

    public FactureGlobaleRejetResource(FactureGlobaleRejetRepository factureGlobaleRejetRepository) {
        this.factureGlobaleRejetRepository = factureGlobaleRejetRepository;
    }

    /**
     * {@code POST  /facture-globale-rejets} : Create a new factureGlobaleRejet.
     *
     * @param factureGlobaleRejet the factureGlobaleRejet to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new factureGlobaleRejet, or with status {@code 400 (Bad Request)} if the factureGlobaleRejet has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/facture-globale-rejets")
    public Mono<ResponseEntity<FactureGlobaleRejet>> createFactureGlobaleRejet(@RequestBody FactureGlobaleRejet factureGlobaleRejet)
        throws URISyntaxException {
        log.debug("REST request to save FactureGlobaleRejet : {}", factureGlobaleRejet);
        if (factureGlobaleRejet.getId() != null) {
            throw new BadRequestAlertException("A new factureGlobaleRejet cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return factureGlobaleRejetRepository
            .save(factureGlobaleRejet)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/facture-globale-rejets/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /facture-globale-rejets/:id} : Updates an existing factureGlobaleRejet.
     *
     * @param id the id of the factureGlobaleRejet to save.
     * @param factureGlobaleRejet the factureGlobaleRejet to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated factureGlobaleRejet,
     * or with status {@code 400 (Bad Request)} if the factureGlobaleRejet is not valid,
     * or with status {@code 500 (Internal Server Error)} if the factureGlobaleRejet couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/facture-globale-rejets/{id}")
    public Mono<ResponseEntity<FactureGlobaleRejet>> updateFactureGlobaleRejet(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FactureGlobaleRejet factureGlobaleRejet
    ) throws URISyntaxException {
        log.debug("REST request to update FactureGlobaleRejet : {}, {}", id, factureGlobaleRejet);
        if (factureGlobaleRejet.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, factureGlobaleRejet.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return factureGlobaleRejetRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return factureGlobaleRejetRepository
                        .save(factureGlobaleRejet)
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
     * {@code PATCH  /facture-globale-rejets/:id} : Partial updates given fields of an existing factureGlobaleRejet, field will ignore if it is null
     *
     * @param id the id of the factureGlobaleRejet to save.
     * @param factureGlobaleRejet the factureGlobaleRejet to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated factureGlobaleRejet,
     * or with status {@code 400 (Bad Request)} if the factureGlobaleRejet is not valid,
     * or with status {@code 404 (Not Found)} if the factureGlobaleRejet is not found,
     * or with status {@code 500 (Internal Server Error)} if the factureGlobaleRejet couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/facture-globale-rejets/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<FactureGlobaleRejet>> partialUpdateFactureGlobaleRejet(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FactureGlobaleRejet factureGlobaleRejet
    ) throws URISyntaxException {
        log.debug("REST request to partial update FactureGlobaleRejet partially : {}, {}", id, factureGlobaleRejet);
        if (factureGlobaleRejet.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, factureGlobaleRejet.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return factureGlobaleRejetRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<FactureGlobaleRejet> result = factureGlobaleRejetRepository
                        .findById(factureGlobaleRejet.getId())
                        .map(
                            existingFactureGlobaleRejet -> {
                                return existingFactureGlobaleRejet;
                            }
                        )
                        .flatMap(factureGlobaleRejetRepository::save);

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
     * {@code GET  /facture-globale-rejets} : get all the factureGlobaleRejets.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of factureGlobaleRejets in body.
     */
    @GetMapping("/facture-globale-rejets")
    public Mono<List<FactureGlobaleRejet>> getAllFactureGlobaleRejets() {
        log.debug("REST request to get all FactureGlobaleRejets");
        return factureGlobaleRejetRepository.findAll().collectList();
    }

    /**
     * {@code GET  /facture-globale-rejets} : get all the factureGlobaleRejets as a stream.
     * @return the {@link Flux} of factureGlobaleRejets.
     */
    @GetMapping(value = "/facture-globale-rejets", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<FactureGlobaleRejet> getAllFactureGlobaleRejetsAsStream() {
        log.debug("REST request to get all FactureGlobaleRejets as a stream");
        return factureGlobaleRejetRepository.findAll();
    }

    /**
     * {@code GET  /facture-globale-rejets/:id} : get the "id" factureGlobaleRejet.
     *
     * @param id the id of the factureGlobaleRejet to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the factureGlobaleRejet, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/facture-globale-rejets/{id}")
    public Mono<ResponseEntity<FactureGlobaleRejet>> getFactureGlobaleRejet(@PathVariable Long id) {
        log.debug("REST request to get FactureGlobaleRejet : {}", id);
        Mono<FactureGlobaleRejet> factureGlobaleRejet = factureGlobaleRejetRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(factureGlobaleRejet);
    }

    /**
     * {@code DELETE  /facture-globale-rejets/:id} : delete the "id" factureGlobaleRejet.
     *
     * @param id the id of the factureGlobaleRejet to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/facture-globale-rejets/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteFactureGlobaleRejet(@PathVariable Long id) {
        log.debug("REST request to delete FactureGlobaleRejet : {}", id);
        return factureGlobaleRejetRepository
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
