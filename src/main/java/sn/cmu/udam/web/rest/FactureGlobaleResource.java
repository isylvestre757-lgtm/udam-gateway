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
import sn.cmu.udam.domain.FactureGlobale;
import sn.cmu.udam.repository.FactureGlobaleRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.FactureGlobale}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class FactureGlobaleResource {

    private final Logger log = LoggerFactory.getLogger(FactureGlobaleResource.class);

    private static final String ENTITY_NAME = "factureGlobale";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final FactureGlobaleRepository factureGlobaleRepository;

    public FactureGlobaleResource(FactureGlobaleRepository factureGlobaleRepository) {
        this.factureGlobaleRepository = factureGlobaleRepository;
    }

    /**
     * {@code POST  /facture-globales} : Create a new factureGlobale.
     *
     * @param factureGlobale the factureGlobale to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new factureGlobale, or with status {@code 400 (Bad Request)} if the factureGlobale has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/facture-globales")
    public Mono<ResponseEntity<FactureGlobale>> createFactureGlobale(@RequestBody FactureGlobale factureGlobale) throws URISyntaxException {
        log.debug("REST request to save FactureGlobale : {}", factureGlobale);
        if (factureGlobale.getId() != null) {
            throw new BadRequestAlertException("A new factureGlobale cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return factureGlobaleRepository
            .save(factureGlobale)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/facture-globales/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /facture-globales/:id} : Updates an existing factureGlobale.
     *
     * @param id the id of the factureGlobale to save.
     * @param factureGlobale the factureGlobale to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated factureGlobale,
     * or with status {@code 400 (Bad Request)} if the factureGlobale is not valid,
     * or with status {@code 500 (Internal Server Error)} if the factureGlobale couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/facture-globales/{id}")
    public Mono<ResponseEntity<FactureGlobale>> updateFactureGlobale(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FactureGlobale factureGlobale
    ) throws URISyntaxException {
        log.debug("REST request to update FactureGlobale : {}, {}", id, factureGlobale);
        if (factureGlobale.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, factureGlobale.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return factureGlobaleRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return factureGlobaleRepository
                        .save(factureGlobale)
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
     * {@code PATCH  /facture-globales/:id} : Partial updates given fields of an existing factureGlobale, field will ignore if it is null
     *
     * @param id the id of the factureGlobale to save.
     * @param factureGlobale the factureGlobale to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated factureGlobale,
     * or with status {@code 400 (Bad Request)} if the factureGlobale is not valid,
     * or with status {@code 404 (Not Found)} if the factureGlobale is not found,
     * or with status {@code 500 (Internal Server Error)} if the factureGlobale couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/facture-globales/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<FactureGlobale>> partialUpdateFactureGlobale(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FactureGlobale factureGlobale
    ) throws URISyntaxException {
        log.debug("REST request to partial update FactureGlobale partially : {}, {}", id, factureGlobale);
        if (factureGlobale.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, factureGlobale.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return factureGlobaleRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<FactureGlobale> result = factureGlobaleRepository
                        .findById(factureGlobale.getId())
                        .map(
                            existingFactureGlobale -> {
                                return existingFactureGlobale;
                            }
                        )
                        .flatMap(factureGlobaleRepository::save);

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
     * {@code GET  /facture-globales} : get all the factureGlobales.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of factureGlobales in body.
     */
    @GetMapping("/facture-globales")
    public Mono<List<FactureGlobale>> getAllFactureGlobales() {
        log.debug("REST request to get all FactureGlobales");
        return factureGlobaleRepository.findAll().collectList();
    }

    /**
     * {@code GET  /facture-globales} : get all the factureGlobales as a stream.
     * @return the {@link Flux} of factureGlobales.
     */
    @GetMapping(value = "/facture-globales", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<FactureGlobale> getAllFactureGlobalesAsStream() {
        log.debug("REST request to get all FactureGlobales as a stream");
        return factureGlobaleRepository.findAll();
    }

    /**
     * {@code GET  /facture-globales/:id} : get the "id" factureGlobale.
     *
     * @param id the id of the factureGlobale to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the factureGlobale, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/facture-globales/{id}")
    public Mono<ResponseEntity<FactureGlobale>> getFactureGlobale(@PathVariable Long id) {
        log.debug("REST request to get FactureGlobale : {}", id);
        Mono<FactureGlobale> factureGlobale = factureGlobaleRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(factureGlobale);
    }

    /**
     * {@code DELETE  /facture-globales/:id} : delete the "id" factureGlobale.
     *
     * @param id the id of the factureGlobale to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/facture-globales/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteFactureGlobale(@PathVariable Long id) {
        log.debug("REST request to delete FactureGlobale : {}", id);
        return factureGlobaleRepository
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
