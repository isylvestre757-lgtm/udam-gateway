package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.Testttt;

/**
 * Spring Data SQL reactive repository for the Testttt entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TesttttRepository extends R2dbcRepository<Testttt, Long>, TesttttRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<Testttt> findAll();

    @Override
    Mono<Testttt> findById(Long id);

    @Override
    <S extends Testttt> Mono<S> save(S entity);
}

interface TesttttRepositoryInternal {
    <S extends Testttt> Mono<S> insert(S entity);
    <S extends Testttt> Mono<S> save(S entity);
    Mono<Integer> update(Testttt entity);

    Flux<Testttt> findAll();
    Mono<Testttt> findById(Long id);
    Flux<Testttt> findAllBy(Pageable pageable);
    Flux<Testttt> findAllBy(Pageable pageable, Criteria criteria);
}
