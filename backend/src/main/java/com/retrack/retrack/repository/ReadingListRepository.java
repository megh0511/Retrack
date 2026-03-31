package com.retrack.retrack.repository;

import com.retrack.retrack.entity.ReadingList;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReadingListRepository extends JpaRepository<ReadingList, Long> {
    List<ReadingList> findByUserId(Long userId);
    List<ReadingList> findByUserIdAndStatus(Long userId, ReadingList.ReadingStatus status);
}
