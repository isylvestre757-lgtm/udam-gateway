package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.TraitementFactG;

/**
 * Spring Data SQL reactive repository for the TraitementFactG entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TraitementFactGRepository extends R2dbcRepository<TraitementFactG, Long>, TraitementFactGRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<TraitementFactG> findAll();

    @Override
    Mono<TraitementFactG> findById(Long id);

    @Override
    <S extends TraitementFactG> Mono<S> save(S entity);
}

interface TraitementFactGRepositoryInternal {
    <S extends TraitementFactG> Mono<S> insert(S entity);
    <S extends TraitementFactG> Mono<S> save(S entity);
    Mono<Integer> update(TraitementFactG entity);

    Flux<TraitementFactG> findAll();
    Mono<TraitementFactG> findById(Long id);
    Flux<TraitementFactG> findAllBy(Pageable pageable);
    Flux<TraitementFactG> findAllBy(Pageable pageable, Criteria criteria);
}
