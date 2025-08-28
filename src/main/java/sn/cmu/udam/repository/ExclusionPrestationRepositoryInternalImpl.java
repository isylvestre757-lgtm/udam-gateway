package sn.cmu.udam.repository;

import static org.springframework.data.relational.core.query.Criteria.where;
import static org.springframework.data.relational.core.query.Query.query;

import io.r2dbc.spi.Row;
import io.r2dbc.spi.RowMetadata;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Optional;
import java.util.function.BiFunction;
import org.springframework.data.domain.Pageable;
import org.springframework.data.r2dbc.core.R2dbcEntityTemplate;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.data.relational.core.sql.Column;
import org.springframework.data.relational.core.sql.Expression;
import org.springframework.data.relational.core.sql.Select;
import org.springframework.data.relational.core.sql.SelectBuilder.SelectFromAndJoin;
import org.springframework.data.relational.core.sql.Table;
import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.r2dbc.core.RowsFetchSpec;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import sn.cmu.udam.domain.ExclusionPrestation;
import sn.cmu.udam.repository.rowmapper.ExclusionPrestationRowMapper;
import sn.cmu.udam.service.EntityManager;

/**
 * Spring Data SQL reactive custom repository implementation for the ExclusionPrestation entity.
 */
@SuppressWarnings("unused")
class ExclusionPrestationRepositoryInternalImpl implements ExclusionPrestationRepositoryInternal {

    private final DatabaseClient db;
    private final R2dbcEntityTemplate r2dbcEntityTemplate;
    private final EntityManager entityManager;

    private final ExclusionPrestationRowMapper exclusionprestationMapper;

    private static final Table entityTable = Table.aliased("exclusion_prestation", EntityManager.ENTITY_ALIAS);

    public ExclusionPrestationRepositoryInternalImpl(
        R2dbcEntityTemplate template,
        EntityManager entityManager,
        ExclusionPrestationRowMapper exclusionprestationMapper
    ) {
        this.db = template.getDatabaseClient();
        this.r2dbcEntityTemplate = template;
        this.entityManager = entityManager;
        this.exclusionprestationMapper = exclusionprestationMapper;
    }

    @Override
    public Flux<ExclusionPrestation> findAllBy(Pageable pageable) {
        return findAllBy(pageable, null);
    }

    @Override
    public Flux<ExclusionPrestation> findAllBy(Pageable pageable, Criteria criteria) {
        return createQuery(pageable, criteria).all();
    }

    RowsFetchSpec<ExclusionPrestation> createQuery(Pageable pageable, Criteria criteria) {
        List<Expression> columns = ExclusionPrestationSqlHelper.getColumns(entityTable, EntityManager.ENTITY_ALIAS);
        SelectFromAndJoin selectFrom = Select.builder().select(columns).from(entityTable);

        String select = entityManager.createSelect(selectFrom, ExclusionPrestation.class, pageable, criteria);
        String alias = entityTable.getReferenceName().getReference();
        String selectWhere = Optional
            .ofNullable(criteria)
            .map(
                crit ->
                    new StringBuilder(select)
                        .append(" ")
                        .append("WHERE")
                        .append(" ")
                        .append(alias)
                        .append(".")
                        .append(crit.toString())
                        .toString()
            )
            .orElse(select); // TODO remove once https://github.com/spring-projects/spring-data-jdbc/issues/907 will be fixed
        return db.sql(selectWhere).map(this::process);
    }

    @Override
    public Flux<ExclusionPrestation> findAll() {
        return findAllBy(null, null);
    }

    @Override
    public Mono<ExclusionPrestation> findById(Long id) {
        return createQuery(null, where("id").is(id)).one();
    }

    private ExclusionPrestation process(Row row, RowMetadata metadata) {
        ExclusionPrestation entity = exclusionprestationMapper.apply(row, "e");
        return entity;
    }

    @Override
    public <S extends ExclusionPrestation> Mono<S> insert(S entity) {
        return entityManager.insert(entity);
    }

    @Override
    public <S extends ExclusionPrestation> Mono<S> save(S entity) {
        if (entity.getId() == null) {
            return insert(entity);
        } else {
            return update(entity)
                .map(
                    numberOfUpdates -> {
                        if (numberOfUpdates.intValue() <= 0) {
                            throw new IllegalStateException("Unable to update ExclusionPrestation with id = " + entity.getId());
                        }
                        return entity;
                    }
                );
        }
    }

    @Override
    public Mono<Integer> update(ExclusionPrestation entity) {
        //fixme is this the proper way?
        return r2dbcEntityTemplate.update(entity).thenReturn(1);
    }
}

class ExclusionPrestationSqlHelper {

    static List<Expression> getColumns(Table table, String columnPrefix) {
        List<Expression> columns = new ArrayList<>();
        columns.add(Column.aliased("id", table, columnPrefix + "_id"));

        return columns;
    }
}
