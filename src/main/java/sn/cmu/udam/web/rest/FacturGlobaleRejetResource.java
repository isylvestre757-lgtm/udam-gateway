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
import sn.cmu.udam.domain.FacturGlobaleRejet;
import sn.cmu.udam.repository.FacturGlobaleRejetRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.FacturGlobaleRejet}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class FacturGlobaleRejetResource {

    private final Logger log = LoggerFactory.getLogger(FacturGlobaleRejetResource.class);

    private static final String ENTITY_NAME = "facturGlobaleRejet";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final FacturGlobaleRejetRepository facturGlobaleRejetRepository;

    public FacturGlobaleRejetResource(FacturGlobaleRejetRepository facturGlobaleRejetRepository) {
        this.facturGlobaleRejetRepository = facturGlobaleRejetRepository;
    }

    /**
     * {@code POST  /factur-globale-rejets} : Create a new facturGlobaleRejet.
     *
     * @param facturGlobaleRejet the facturGlobaleRejet to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new facturGlobaleRejet, or with status {@code 400 (Bad Request)} if the facturGlobaleRejet has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/factur-globale-rejets")
    public Mono<ResponseEntity<FacturGlobaleRejet>> createFacturGlobaleRejet(@RequestBody FacturGlobaleRejet facturGlobaleRejet)
        throws URISyntaxException {
        log.debug("REST request to save FacturGlobaleRejet : {}", facturGlobaleRejet);
        if (facturGlobaleRejet.getId() != null) {
            throw new BadRequestAlertException("A new facturGlobaleRejet cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return facturGlobaleRejetRepository
            .save(facturGlobaleRejet)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/factur-globale-rejets/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /factur-globale-rejets/:id} : Updates an existing facturGlobaleRejet.
     *
     * @param id the id of the facturGlobaleRejet to save.
     * @param facturGlobaleRejet the facturGlobaleRejet to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated facturGlobaleRejet,
     * or with status {@code 400 (Bad Request)} if the facturGlobaleRejet is not valid,
     * or with status {@code 500 (Internal Server Error)} if the facturGlobaleRejet couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/factur-globale-rejets/{id}")
    public Mono<ResponseEntity<FacturGlobaleRejet>> updateFacturGlobaleRejet(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FacturGlobaleRejet facturGlobaleRejet
    ) throws URISyntaxException {
        log.debug("REST request to update FacturGlobaleRejet : {}, {}", id, facturGlobaleRejet);
        if (facturGlobaleRejet.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, facturGlobaleRejet.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return facturGlobaleRejetRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return facturGlobaleRejetRepository
                        .save(facturGlobaleRejet)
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
     * {@code PATCH  /factur-globale-rejets/:id} : Partial updates given fields of an existing facturGlobaleRejet, field will ignore if it is null
     *
     * @param id the id of the facturGlobaleRejet to save.
     * @param facturGlobaleRejet the facturGlobaleRejet to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated facturGlobaleRejet,
     * or with status {@code 400 (Bad Request)} if the facturGlobaleRejet is not valid,
     * or with status {@code 404 (Not Found)} if the facturGlobaleRejet is not found,
     * or with status {@code 500 (Internal Server Error)} if the facturGlobaleRejet couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/factur-globale-rejets/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<FacturGlobaleRejet>> partialUpdateFacturGlobaleRejet(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody FacturGlobaleRejet facturGlobaleRejet
    ) throws URISyntaxException {
        log.debug("REST request to partial update FacturGlobaleRejet partially : {}, {}", id, facturGlobaleRejet);
        if (facturGlobaleRejet.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, facturGlobaleRejet.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return facturGlobaleRejetRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<FacturGlobaleRejet> result = facturGlobaleRejetRepository
                        .findById(facturGlobaleRejet.getId())
                        .map(
                            existingFacturGlobaleRejet -> {
                                return existingFacturGlobaleRejet;
                            }
                        )
                        .flatMap(facturGlobaleRejetRepository::save);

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
     * {@code GET  /factur-globale-rejets} : get all the facturGlobaleRejets.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of facturGlobaleRejets in body.
     */
    @GetMapping("/factur-globale-rejets")
    public Mono<List<FacturGlobaleRejet>> getAllFacturGlobaleRejets() {
        log.debug("REST request to get all FacturGlobaleRejets");
        return facturGlobaleRejetRepository.findAll().collectList();
    }

    /**
     * {@code GET  /factur-globale-rejets} : get all the facturGlobaleRejets as a stream.
     * @return the {@link Flux} of facturGlobaleRejets.
     */
    @GetMapping(value = "/factur-globale-rejets", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<FacturGlobaleRejet> getAllFacturGlobaleRejetsAsStream() {
        log.debug("REST request to get all FacturGlobaleRejets as a stream");
        return facturGlobaleRejetRepository.findAll();
    }

    /**
     * {@code GET  /factur-globale-rejets/:id} : get the "id" facturGlobaleRejet.
     *
     * @param id the id of the facturGlobaleRejet to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the facturGlobaleRejet, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/factur-globale-rejets/{id}")
    public Mono<ResponseEntity<FacturGlobaleRejet>> getFacturGlobaleRejet(@PathVariable Long id) {
        log.debug("REST request to get FacturGlobaleRejet : {}", id);
        Mono<FacturGlobaleRejet> facturGlobaleRejet = facturGlobaleRejetRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(facturGlobaleRejet);
    }

    /**
     * {@code DELETE  /factur-globale-rejets/:id} : delete the "id" facturGlobaleRejet.
     *
     * @param id the id of the facturGlobaleRejet to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/factur-globale-rejets/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteFacturGlobaleRejet(@PathVariable Long id) {
        log.debug("REST request to delete FacturGlobaleRejet : {}", id);
        return facturGlobaleRejetRepository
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
