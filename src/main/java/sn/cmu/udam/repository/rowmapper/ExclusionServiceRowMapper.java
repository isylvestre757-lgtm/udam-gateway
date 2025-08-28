package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.ExclusionService;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link ExclusionService}, with proper type conversions.
 */
@Service
public class ExclusionServiceRowMapper implements BiFunction<Row, String, ExclusionService> {

    private final ColumnConverter converter;

    public ExclusionServiceRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link ExclusionService} stored in the database.
     */
    @Override
    public ExclusionService apply(Row row, String prefix) {
        ExclusionService entity = new ExclusionService();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
