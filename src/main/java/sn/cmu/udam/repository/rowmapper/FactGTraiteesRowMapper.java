package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.FactGTraitees;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link FactGTraitees}, with proper type conversions.
 */
@Service
public class FactGTraiteesRowMapper implements BiFunction<Row, String, FactGTraitees> {

    private final ColumnConverter converter;

    public FactGTraiteesRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link FactGTraitees} stored in the database.
     */
    @Override
    public FactGTraitees apply(Row row, String prefix) {
        FactGTraitees entity = new FactGTraitees();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
