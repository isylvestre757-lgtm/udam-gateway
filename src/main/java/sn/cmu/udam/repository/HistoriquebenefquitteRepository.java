package sn.cmu.udam.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.Historiquebenefquitte;

/**
 * Spring Data SQL reactive repository for the Historiquebenefquitte entity.
 */
@SuppressWarnings("unused")
@Repository
public interface HistoriquebenefquitteRepository
    extends R2dbcRepository<Historiquebenefquitte, Long>, HistoriquebenefquitteRepositoryInternal {
    // just to avoid having unambigous methods
    @Override
    Flux<Historiquebenefquitte> findAll();

    @Override
    Mono<Historiquebenefquitte> findById(Long id);

    @Override
    <S extends Historiquebenefquitte> Mono<S> save(S entity);
}

interface HistoriquebenefquitteRepositoryInternal {
    <S extends Historiquebenefquitte> Mono<S> insert(S entity);
    <S extends Historiquebenefquitte> Mono<S> save(S entity);
    Mono<Integer> update(Historiquebenefquitte entity);

    Flux<Historiquebenefquitte> findAll();
    Mono<Historiquebenefquitte> findById(Long id);
    Flux<Historiquebenefquitte> findAllBy(Pageable pageable);
    Flux<Historiquebenefquitte> findAllBy(Pageable pageable, Criteria criteria);
}
