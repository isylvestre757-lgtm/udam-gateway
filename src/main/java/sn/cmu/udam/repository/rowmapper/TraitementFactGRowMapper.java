package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.TraitementFactG;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link TraitementFactG}, with proper type conversions.
 */
@Service
public class TraitementFactGRowMapper implements BiFunction<Row, String, TraitementFactG> {

    private final ColumnConverter converter;

    public TraitementFactGRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link TraitementFactG} stored in the database.
     */
    @Override
    public TraitementFactG apply(Row row, String prefix) {
        TraitementFactG entity = new TraitementFactG();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
