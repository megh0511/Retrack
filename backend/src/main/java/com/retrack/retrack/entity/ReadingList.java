package com.retrack.retrack.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "reading_lists")
@Data
public class ReadingList {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Long userId;
    private Long bookId;
    
    @Enumerated(EnumType.STRING)
    private ReadingStatus status; // WANT_TO_READ, CURRENTLY_READING, COMPLETED
    
    private Integer currentPage;
    private Double readingPercentage;

    public enum ReadingStatus {
        WANT_TO_READ, CURRENTLY_READING, COMPLETED
    }
}
