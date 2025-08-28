package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.ExclusionMedicament;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link ExclusionMedicament}, with proper type conversions.
 */
@Service
public class ExclusionMedicamentRowMapper implements BiFunction<Row, String, ExclusionMedicament> {

    private final ColumnConverter converter;

    public ExclusionMedicamentRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link ExclusionMedicament} stored in the database.
     */
    @Override
    public ExclusionMedicament apply(Row row, String prefix) {
        ExclusionMedicament entity = new ExclusionMedicament();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
