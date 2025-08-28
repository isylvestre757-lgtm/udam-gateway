package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.ExclusionService;

/**
 * Spring Data SQL reactive repository for the ExclusionService entity.
 */
@SuppressWarnings("unused")
@Repository
public interface ExclusionServiceRepository extends R2dbcRepository<ExclusionService, Long>, ExclusionServiceRepositoryInternal {
    Flux<ExclusionService> findAllBy(Pageable pageable);

    // just to avoid having unambigous methods
    @Override
    Flux<ExclusionService> findAll();

    @Override
    Mono<ExclusionService> findById(Long id);

    @Override
    <S extends ExclusionService> Mono<S> save(S entity);
}

interface ExclusionServiceRepositoryInternal {
    <S extends ExclusionService> Mono<S> insert(S entity);
    <S extends ExclusionService> Mono<S> save(S entity);
    Mono<Integer> update(ExclusionService entity);

    Flux<ExclusionService> findAll();
    Mono<ExclusionService> findById(Long id);
    Flux<ExclusionService> findAllBy(Pageable pageable);
    Flux<ExclusionService> findAllBy(Pageable pageable, Criteria criteria);
}
