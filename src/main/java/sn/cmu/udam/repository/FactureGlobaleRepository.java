package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.FactureGlobale;

/**
 * Spring Data SQL reactive repository for the FactureGlobale entity.
 */
@SuppressWarnings("unused")
@Repository
public interface FactureGlobaleRepository extends R2dbcRepository<FactureGlobale, Long>, FactureGlobaleRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<FactureGlobale> findAll();

    @Override
    Mono<FactureGlobale> findById(Long id);

    @Override
    <S extends FactureGlobale> Mono<S> save(S entity);
}

interface FactureGlobaleRepositoryInternal {
    <S extends FactureGlobale> Mono<S> insert(S entity);
    <S extends FactureGlobale> Mono<S> save(S entity);
    Mono<Integer> update(FactureGlobale entity);

    Flux<FactureGlobale> findAll();
    Mono<FactureGlobale> findById(Long id);
    Flux<FactureGlobale> findAllBy(Pageable pageable);
    Flux<FactureGlobale> findAllBy(Pageable pageable, Criteria criteria);
}
