package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.SaisieFactG;

/**
 * Spring Data SQL reactive repository for the SaisieFactG entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SaisieFactGRepository extends R2dbcRepository<SaisieFactG, Long>, SaisieFactGRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<SaisieFactG> findAll();

    @Override
    Mono<SaisieFactG> findById(Long id);

    @Override
    <S extends SaisieFactG> Mono<S> save(S entity);
}

interface SaisieFactGRepositoryInternal {
    <S extends SaisieFactG> Mono<S> insert(S entity);
    <S extends SaisieFactG> Mono<S> save(S entity);
    Mono<Integer> update(SaisieFactG entity);

    Flux<SaisieFactG> findAll();
    Mono<SaisieFactG> findById(Long id);
    Flux<SaisieFactG> findAllBy(Pageable pageable);
    Flux<SaisieFactG> findAllBy(Pageable pageable, Criteria criteria);
}
