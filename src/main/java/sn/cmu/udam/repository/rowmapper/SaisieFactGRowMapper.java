package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.SaisieFactG;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link SaisieFactG}, with proper type conversions.
 */
@Service
public class SaisieFactGRowMapper implements BiFunction<Row, String, SaisieFactG> {

    private final ColumnConverter converter;

    public SaisieFactGRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link SaisieFactG} stored in the database.
     */
    @Override
    public SaisieFactG apply(Row row, String prefix) {
        SaisieFactG entity = new SaisieFactG();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
