package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.ExclusionPrestation;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link ExclusionPrestation}, with proper type conversions.
 */
@Service
public class ExclusionPrestationRowMapper implements BiFunction<Row, String, ExclusionPrestation> {

    private final ColumnConverter converter;

    public ExclusionPrestationRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link ExclusionPrestation} stored in the database.
     */
    @Override
    public ExclusionPrestation apply(Row row, String prefix) {
        ExclusionPrestation entity = new ExclusionPrestation();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
