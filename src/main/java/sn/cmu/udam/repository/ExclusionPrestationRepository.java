package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.ExclusionPrestation;

/**
 * Spring Data SQL reactive repository for the ExclusionPrestation entity.
 */
@SuppressWarnings("unused")
@Repository
public interface ExclusionPrestationRepository extends R2dbcRepository<ExclusionPrestation, Long>, ExclusionPrestationRepositoryInternal {
    Flux<ExclusionPrestation> findAllBy(Pageable pageable);

    // just to avoid having unambigous methods
    @Override
    Flux<ExclusionPrestation> findAll();

    @Override
    Mono<ExclusionPrestation> findById(Long id);

    @Override
    <S extends ExclusionPrestation> Mono<S> save(S entity);
}

interface ExclusionPrestationRepositoryInternal {
    <S extends ExclusionPrestation> Mono<S> insert(S entity);
    <S extends ExclusionPrestation> Mono<S> save(S entity);
    Mono<Integer> update(ExclusionPrestation entity);

    Flux<ExclusionPrestation> findAll();
    Mono<ExclusionPrestation> findById(Long id);
    Flux<ExclusionPrestation> findAllBy(Pageable pageable);
    Flux<ExclusionPrestation> findAllBy(Pageable pageable, Criteria criteria);
}
