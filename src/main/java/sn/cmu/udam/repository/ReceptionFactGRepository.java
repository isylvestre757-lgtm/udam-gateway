package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.ReceptionFactG;

/**
 * Spring Data SQL reactive repository for the ReceptionFactG entity.
 */
@SuppressWarnings("unused")
@Repository
public interface ReceptionFactGRepository extends R2dbcRepository<ReceptionFactG, Long>, ReceptionFactGRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<ReceptionFactG> findAll();

    @Override
    Mono<ReceptionFactG> findById(Long id);

    @Override
    <S extends ReceptionFactG> Mono<S> save(S entity);
}

interface ReceptionFactGRepositoryInternal {
    <S extends ReceptionFactG> Mono<S> insert(S entity);
    <S extends ReceptionFactG> Mono<S> save(S entity);
    Mono<Integer> update(ReceptionFactG entity);

    Flux<ReceptionFactG> findAll();
    Mono<ReceptionFactG> findById(Long id);
    Flux<ReceptionFactG> findAllBy(Pageable pageable);
    Flux<ReceptionFactG> findAllBy(Pageable pageable, Criteria criteria);
}
