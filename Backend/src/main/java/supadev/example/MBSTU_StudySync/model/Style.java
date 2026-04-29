package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.Embeddable;
import lombok.Data;

@Data
@Embeddable
public class Style {
    private int textSize;
    private boolean isBold;
    private boolean isItalic;
    private boolean isUnderline;
    private String textAlign;
    private String bgColor;
    private String textColor;//df
}

