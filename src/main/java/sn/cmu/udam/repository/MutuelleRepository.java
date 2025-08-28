package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.Mutuelle;

/**
 * Spring Data SQL reactive repository for the Mutuelle entity.
 */
@SuppressWarnings("unused")
@Repository
public interface MutuelleRepository extends R2dbcRepository<Mutuelle, Long>, MutuelleRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<Mutuelle> findAll();

    @Override
    Mono<Mutuelle> findById(Long id);

    @Override
    <S extends Mutuelle> Mono<S> save(S entity);
}

interface MutuelleRepositoryInternal {
    <S extends Mutuelle> Mono<S> insert(S entity);
    <S extends Mutuelle> Mono<S> save(S entity);
    Mono<Integer> update(Mutuelle entity);

    Flux<Mutuelle> findAll();
    Mono<Mutuelle> findById(Long id);
    Flux<Mutuelle> findAllBy(Pageable pageable);
    Flux<Mutuelle> findAllBy(Pageable pageable, Criteria criteria);
}
