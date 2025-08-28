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
import sn.cmu.udam.domain.Mutuelle;
import sn.cmu.udam.repository.MutuelleRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.Mutuelle}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class MutuelleResource {

    private final Logger log = LoggerFactory.getLogger(MutuelleResource.class);

    private static final String ENTITY_NAME = "mutuelle";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final MutuelleRepository mutuelleRepository;

    public MutuelleResource(MutuelleRepository mutuelleRepository) {
        this.mutuelleRepository = mutuelleRepository;
    }

    /**
     * {@code POST  /mutuelles} : Create a new mutuelle.
     *
     * @param mutuelle the mutuelle to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new mutuelle, or with status {@code 400 (Bad Request)} if the mutuelle has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/mutuelles")
    public Mono<ResponseEntity<Mutuelle>> createMutuelle(@RequestBody Mutuelle mutuelle) throws URISyntaxException {
        log.debug("REST request to save Mutuelle : {}", mutuelle);
        if (mutuelle.getId() != null) {
            throw new BadRequestAlertException("A new mutuelle cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return mutuelleRepository
            .save(mutuelle)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/mutuelles/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /mutuelles/:id} : Updates an existing mutuelle.
     *
     * @param id the id of the mutuelle to save.
     * @param mutuelle the mutuelle to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated mutuelle,
     * or with status {@code 400 (Bad Request)} if the mutuelle is not valid,
     * or with status {@code 500 (Internal Server Error)} if the mutuelle couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/mutuelles/{id}")
    public Mono<ResponseEntity<Mutuelle>> updateMutuelle(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Mutuelle mutuelle
    ) throws URISyntaxException {
        log.debug("REST request to update Mutuelle : {}, {}", id, mutuelle);
        if (mutuelle.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, mutuelle.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return mutuelleRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return mutuelleRepository
                        .save(mutuelle)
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
     * {@code PATCH  /mutuelles/:id} : Partial updates given fields of an existing mutuelle, field will ignore if it is null
     *
     * @param id the id of the mutuelle to save.
     * @param mutuelle the mutuelle to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated mutuelle,
     * or with status {@code 400 (Bad Request)} if the mutuelle is not valid,
     * or with status {@code 404 (Not Found)} if the mutuelle is not found,
     * or with status {@code 500 (Internal Server Error)} if the mutuelle couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/mutuelles/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<Mutuelle>> partialUpdateMutuelle(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Mutuelle mutuelle
    ) throws URISyntaxException {
        log.debug("REST request to partial update Mutuelle partially : {}, {}", id, mutuelle);
        if (mutuelle.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, mutuelle.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return mutuelleRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<Mutuelle> result = mutuelleRepository
                        .findById(mutuelle.getId())
                        .map(
                            existingMutuelle -> {
                                return existingMutuelle;
                            }
                        )
                        .flatMap(mutuelleRepository::save);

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
     * {@code GET  /mutuelles} : get all the mutuelles.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of mutuelles in body.
     */
    @GetMapping("/mutuelles")
    public Mono<List<Mutuelle>> getAllMutuelles() {
        log.debug("REST request to get all Mutuelles");
        return mutuelleRepository.findAll().collectList();
    }

    /**
     * {@code GET  /mutuelles} : get all the mutuelles as a stream.
     * @return the {@link Flux} of mutuelles.
     */
    @GetMapping(value = "/mutuelles", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<Mutuelle> getAllMutuellesAsStream() {
        log.debug("REST request to get all Mutuelles as a stream");
        return mutuelleRepository.findAll();
    }

    /**
     * {@code GET  /mutuelles/:id} : get the "id" mutuelle.
     *
     * @param id the id of the mutuelle to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the mutuelle, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/mutuelles/{id}")
    public Mono<ResponseEntity<Mutuelle>> getMutuelle(@PathVariable Long id) {
        log.debug("REST request to get Mutuelle : {}", id);
        Mono<Mutuelle> mutuelle = mutuelleRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(mutuelle);
    }

    /**
     * {@code DELETE  /mutuelles/:id} : delete the "id" mutuelle.
     *
     * @param id the id of the mutuelle to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/mutuelles/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteMutuelle(@PathVariable Long id) {
        log.debug("REST request to delete Mutuelle : {}", id);
        return mutuelleRepository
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
