package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.FactureGlobaleRejet;

/**
 * Spring Data SQL reactive repository for the FactureGlobaleRejet entity.
 */
@SuppressWarnings("unused")
@Repository
public interface FactureGlobaleRejetRepository extends R2dbcRepository<FactureGlobaleRejet, Long>, FactureGlobaleRejetRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<FactureGlobaleRejet> findAll();

    @Override
    Mono<FactureGlobaleRejet> findById(Long id);

    @Override
    <S extends FactureGlobaleRejet> Mono<S> save(S entity);
}

interface FactureGlobaleRejetRepositoryInternal {
    <S extends FactureGlobaleRejet> Mono<S> insert(S entity);
    <S extends FactureGlobaleRejet> Mono<S> save(S entity);
    Mono<Integer> update(FactureGlobaleRejet entity);

    Flux<FactureGlobaleRejet> findAll();
    Mono<FactureGlobaleRejet> findById(Long id);
    Flux<FactureGlobaleRejet> findAllBy(Pageable pageable);
    Flux<FactureGlobaleRejet> findAllBy(Pageable pageable, Criteria criteria);
}
