package com.retrack.retrack.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "books")
@Data
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String author;
    private String publisher;
    private String genre;
    private Integer publicationYear;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String coverImage;
}
