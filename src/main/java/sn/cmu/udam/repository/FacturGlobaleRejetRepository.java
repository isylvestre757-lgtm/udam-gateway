package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.FacturGlobaleRejet;

/**
 * Spring Data SQL reactive repository for the FacturGlobaleRejet entity.
 */
@SuppressWarnings("unused")
@Repository
public interface FacturGlobaleRejetRepository extends R2dbcRepository<FacturGlobaleRejet, Long>, FacturGlobaleRejetRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<FacturGlobaleRejet> findAll();

    @Override
    Mono<FacturGlobaleRejet> findById(Long id);

    @Override
    <S extends FacturGlobaleRejet> Mono<S> save(S entity);
}

interface FacturGlobaleRejetRepositoryInternal {
    <S extends FacturGlobaleRejet> Mono<S> insert(S entity);
    <S extends FacturGlobaleRejet> Mono<S> save(S entity);
    Mono<Integer> update(FacturGlobaleRejet entity);

    Flux<FacturGlobaleRejet> findAll();
    Mono<FacturGlobaleRejet> findById(Long id);
    Flux<FacturGlobaleRejet> findAllBy(Pageable pageable);
    Flux<FacturGlobaleRejet> findAllBy(Pageable pageable, Criteria criteria);
}
