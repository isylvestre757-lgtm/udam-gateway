package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.ConvensionPaquetServiceOffert;

/**
 * Spring Data SQL reactive repository for the ConvensionPaquetServiceOffert entity.
 */
@SuppressWarnings("unused")
@Repository
public interface ConvensionPaquetServiceOffertRepository
    extends R2dbcRepository<ConvensionPaquetServiceOffert, Long>, ConvensionPaquetServiceOffertRepositoryInternal {
    Flux<ConvensionPaquetServiceOffert> findAllBy(Pageable pageable);

    // just to avoid having unambigous methods
    @Override
    Flux<ConvensionPaquetServiceOffert> findAll();

    @Override
    Mono<ConvensionPaquetServiceOffert> findById(Long id);

    @Override
    <S extends ConvensionPaquetServiceOffert> Mono<S> save(S entity);
}

interface ConvensionPaquetServiceOffertRepositoryInternal {
    <S extends ConvensionPaquetServiceOffert> Mono<S> insert(S entity);
    <S extends ConvensionPaquetServiceOffert> Mono<S> save(S entity);
    Mono<Integer> update(ConvensionPaquetServiceOffert entity);

    Flux<ConvensionPaquetServiceOffert> findAll();
    Mono<ConvensionPaquetServiceOffert> findById(Long id);
    Flux<ConvensionPaquetServiceOffert> findAllBy(Pageable pageable);
    Flux<ConvensionPaquetServiceOffert> findAllBy(Pageable pageable, Criteria criteria);
}
