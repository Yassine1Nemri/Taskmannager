package com.taskmanager.service;

import com.taskmanager.dto.TaskDto;
import com.taskmanager.entity.Task;
import com.taskmanager.entity.TaskStatus;
import com.taskmanager.mapper.TaskMapper;
import com.taskmanager.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private TaskMapper taskMapper;
    
    // Créer une nouvelle tâche
    public TaskDto createTask(TaskDto taskDto) {
        Task task = taskMapper.toEntity(taskDto);
        Task savedTask = taskRepository.save(task);
        return taskMapper.toDto(savedTask);
    }
    
    // Récupérer toutes les tâches
    public List<TaskDto> getAllTasks() {
        return taskRepository.findAll()
                .stream()
                .map(taskMapper::toDto)
                .collect(Collectors.toList());
    }
    
    // Récupérer une tâche par ID
    public Optional<TaskDto> getTaskById(Long id) {
        return taskRepository.findById(id)
                .map(taskMapper::toDto);
    }
    
    // Mettre à jour une tâche
    public Optional<TaskDto> updateTask(Long id, TaskDto taskDto) {
        return taskRepository.findById(id)
                .map(existingTask -> {
                    existingTask.setTitle(taskDto.getTitle());
                    existingTask.setDescription(taskDto.getDescription());
                    existingTask.setStatus(taskDto.getStatus());
                    existingTask.setDueDate(taskDto.getDueDate());
                    Task updatedTask = taskRepository.save(existingTask);
                    return taskMapper.toDto(updatedTask);
                });
    }
    
    // Supprimer une tâche
    public boolean deleteTask(Long id) {
        if (taskRepository.existsById(id)) {
            taskRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    // Rechercher par statut
    public List<TaskDto> getTasksByStatus(TaskStatus status) {
        return taskRepository.findByStatus(status)
                .stream()
                .map(taskMapper::toDto)
                .collect(Collectors.toList());
    }
    
    // Rechercher par date d'échéance
    public List<TaskDto> getTasksByDueDate(LocalDate dueDate) {
        return taskRepository.findByDueDate(dueDate)
                .stream()
                .map(taskMapper::toDto)
                .collect(Collectors.toList());
    }
    
    // Recherche avec filtres
    public List<TaskDto> searchTasks(TaskStatus status, LocalDate dueDate, String keyword) {
        return taskRepository.findTasksWithFilters(status, dueDate, keyword)
                .stream()
                .map(taskMapper::toDto)
                .collect(Collectors.toList());
    }
    
    // Rechercher par mot-clé dans le titre
    public List<TaskDto> searchTasksByKeyword(String keyword) {
        return taskRepository.findByTitleContainingIgnoreCase(keyword)
                .stream()
                .map(taskMapper::toDto)
                .collect(Collectors.toList());
    }
} 