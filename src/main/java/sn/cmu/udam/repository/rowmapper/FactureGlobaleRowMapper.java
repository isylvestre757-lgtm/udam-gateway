package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.FactureGlobale;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link FactureGlobale}, with proper type conversions.
 */
@Service
public class FactureGlobaleRowMapper implements BiFunction<Row, String, FactureGlobale> {

    private final ColumnConverter converter;

    public FactureGlobaleRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link FactureGlobale} stored in the database.
     */
    @Override
    public FactureGlobale apply(Row row, String prefix) {
        FactureGlobale entity = new FactureGlobale();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
