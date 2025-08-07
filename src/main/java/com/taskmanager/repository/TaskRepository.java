package com.taskmanager.repository;

import com.taskmanager.entity.Task;
import com.taskmanager.entity.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    // Recherche par statut
    List<Task> findByStatus(TaskStatus status);
    
    // Recherche par date d'échéance
    List<Task> findByDueDate(LocalDate dueDate);
    
    // Recherche par statut et date d'échéance
    List<Task> findByStatusAndDueDate(TaskStatus status, LocalDate dueDate);
    
    // Recherche par date d'échéance avant une date donnée
    List<Task> findByDueDateBefore(LocalDate date);
    
    // Recherche par date d'échéance après une date donnée
    List<Task> findByDueDateAfter(LocalDate date);
    
    // Recherche par titre contenant un mot-clé
    List<Task> findByTitleContainingIgnoreCase(String keyword);
    
    // Recherche personnalisée avec JPQL
    @Query("SELECT t FROM Task t WHERE " +
           "(:status IS NULL OR t.status = :status) AND " +
           "(:dueDate IS NULL OR t.dueDate = :dueDate) AND " +
           "(:keyword IS NULL OR LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Task> findTasksWithFilters(@Param("status") TaskStatus status,
                                   @Param("dueDate") LocalDate dueDate,
                                   @Param("keyword") String keyword);
} 