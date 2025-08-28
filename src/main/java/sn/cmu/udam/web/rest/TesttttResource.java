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
import sn.cmu.udam.domain.Testttt;
import sn.cmu.udam.repository.TesttttRepository;
import sn.cmu.udam.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.reactive.ResponseUtil;

/**
 * REST controller for managing {@link sn.cmu.udam.domain.Testttt}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class TesttttResource {

    private final Logger log = LoggerFactory.getLogger(TesttttResource.class);

    private static final String ENTITY_NAME = "testttt";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final TesttttRepository testtttRepository;

    public TesttttResource(TesttttRepository testtttRepository) {
        this.testtttRepository = testtttRepository;
    }

    /**
     * {@code POST  /testttts} : Create a new testttt.
     *
     * @param testttt the testttt to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new testttt, or with status {@code 400 (Bad Request)} if the testttt has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/testttts")
    public Mono<ResponseEntity<Testttt>> createTestttt(@RequestBody Testttt testttt) throws URISyntaxException {
        log.debug("REST request to save Testttt : {}", testttt);
        if (testttt.getId() != null) {
            throw new BadRequestAlertException("A new testttt cannot already have an ID", ENTITY_NAME, "idexists");
        }
        return testtttRepository
            .save(testttt)
            .map(
                result -> {
                    try {
                        return ResponseEntity
                            .created(new URI("/api/testttts/" + result.getId()))
                            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, result.getId().toString()))
                            .body(result);
                    } catch (URISyntaxException e) {
                        throw new RuntimeException(e);
                    }
                }
            );
    }

    /**
     * {@code PUT  /testttts/:id} : Updates an existing testttt.
     *
     * @param id the id of the testttt to save.
     * @param testttt the testttt to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated testttt,
     * or with status {@code 400 (Bad Request)} if the testttt is not valid,
     * or with status {@code 500 (Internal Server Error)} if the testttt couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/testttts/{id}")
    public Mono<ResponseEntity<Testttt>> updateTestttt(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Testttt testttt
    ) throws URISyntaxException {
        log.debug("REST request to update Testttt : {}, {}", id, testttt);
        if (testttt.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, testttt.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return testtttRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    return testtttRepository
                        .save(testttt)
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
     * {@code PATCH  /testttts/:id} : Partial updates given fields of an existing testttt, field will ignore if it is null
     *
     * @param id the id of the testttt to save.
     * @param testttt the testttt to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated testttt,
     * or with status {@code 400 (Bad Request)} if the testttt is not valid,
     * or with status {@code 404 (Not Found)} if the testttt is not found,
     * or with status {@code 500 (Internal Server Error)} if the testttt couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/testttts/{id}", consumes = "application/merge-patch+json")
    public Mono<ResponseEntity<Testttt>> partialUpdateTestttt(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody Testttt testttt
    ) throws URISyntaxException {
        log.debug("REST request to partial update Testttt partially : {}, {}", id, testttt);
        if (testttt.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, testttt.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        return testtttRepository
            .existsById(id)
            .flatMap(
                exists -> {
                    if (!exists) {
                        return Mono.error(new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound"));
                    }

                    Mono<Testttt> result = testtttRepository
                        .findById(testttt.getId())
                        .map(
                            existingTestttt -> {
                                return existingTestttt;
                            }
                        )
                        .flatMap(testtttRepository::save);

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
     * {@code GET  /testttts} : get all the testttts.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of testttts in body.
     */
    @GetMapping("/testttts")
    public Mono<List<Testttt>> getAllTestttts() {
        log.debug("REST request to get all Testttts");
        return testtttRepository.findAll().collectList();
    }

    /**
     * {@code GET  /testttts} : get all the testttts as a stream.
     * @return the {@link Flux} of testttts.
     */
    @GetMapping(value = "/testttts", produces = MediaType.APPLICATION_NDJSON_VALUE)
    public Flux<Testttt> getAllTesttttsAsStream() {
        log.debug("REST request to get all Testttts as a stream");
        return testtttRepository.findAll();
    }

    /**
     * {@code GET  /testttts/:id} : get the "id" testttt.
     *
     * @param id the id of the testttt to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the testttt, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/testttts/{id}")
    public Mono<ResponseEntity<Testttt>> getTestttt(@PathVariable Long id) {
        log.debug("REST request to get Testttt : {}", id);
        Mono<Testttt> testttt = testtttRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(testttt);
    }

    /**
     * {@code DELETE  /testttts/:id} : delete the "id" testttt.
     *
     * @param id the id of the testttt to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/testttts/{id}")
    @ResponseStatus(code = HttpStatus.NO_CONTENT)
    public Mono<ResponseEntity<Void>> deleteTestttt(@PathVariable Long id) {
        log.debug("REST request to delete Testttt : {}", id);
        return testtttRepository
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
