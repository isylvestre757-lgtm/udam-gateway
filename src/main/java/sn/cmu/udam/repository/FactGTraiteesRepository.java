package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.FactGTraitees;

/**
 * Spring Data SQL reactive repository for the FactGTraitees entity.
 */
@SuppressWarnings("unused")
@Repository
public interface FactGTraiteesRepository extends R2dbcRepository<FactGTraitees, Long>, FactGTraiteesRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<FactGTraitees> findAll();

    @Override
    Mono<FactGTraitees> findById(Long id);

    @Override
    <S extends FactGTraitees> Mono<S> save(S entity);
}

interface FactGTraiteesRepositoryInternal {
    <S extends FactGTraitees> Mono<S> insert(S entity);
    <S extends FactGTraitees> Mono<S> save(S entity);
    Mono<Integer> update(FactGTraitees entity);

    Flux<FactGTraitees> findAll();
    Mono<FactGTraitees> findById(Long id);
    Flux<FactGTraitees> findAllBy(Pageable pageable);
    Flux<FactGTraitees> findAllBy(Pageable pageable, Criteria criteria);
}
