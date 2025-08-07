    package com.taskmanager.controller;

    import com.taskmanager.dto.TaskDto;
    import com.taskmanager.entity.TaskStatus;
    import com.taskmanager.service.TaskService;
    import jakarta.validation.Valid;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.format.annotation.DateTimeFormat;
    import org.springframework.http.HttpStatus;
    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.*;

    import java.time.LocalDate;
    import java.util.List;
    import java.util.Optional;

    @RestController
    @RequestMapping("/api/tasks")
    @CrossOrigin(origins = {"http://localhost:3000", "http://localhost:4200"})
    public class TaskController {

        @Autowired
        private TaskService taskService;

        // Créer une nouvelle tâche
        @PostMapping
        public ResponseEntity<TaskDto> createTask(@Valid @RequestBody TaskDto taskDto) {
            TaskDto createdTask = taskService.createTask(taskDto);
            return new ResponseEntity<>(createdTask, HttpStatus.CREATED);
        }

        // Récupérer toutes les tâches
        @GetMapping
        public ResponseEntity<List<TaskDto>> getAllTasks() {
            List<TaskDto> tasks = taskService.getAllTasks();
            return ResponseEntity.ok(tasks);
        }

        // Récupérer une tâche par ID
        @GetMapping("/{id}")
        public ResponseEntity<TaskDto> getTaskById(@PathVariable Long id) {
            Optional<TaskDto> task = taskService.getTaskById(id);
            return task.map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }

        // Mettre à jour une tâche
        @PutMapping("/{id}")
        public ResponseEntity<TaskDto> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDto taskDto) {
            Optional<TaskDto> updatedTask = taskService.updateTask(id, taskDto);
            return updatedTask.map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }

        // Supprimer une tâche
        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
            boolean deleted = taskService.deleteTask(id);
            if (deleted) {
                return ResponseEntity.noContent().build();
            } else {
                return ResponseEntity.notFound().build();
            }
        }

        // Rechercher par statut
        @GetMapping("/status/{status}")
        public ResponseEntity<List<TaskDto>> getTasksByStatus(@PathVariable TaskStatus status) {
            List<TaskDto> tasks = taskService.getTasksByStatus(status);
            return ResponseEntity.ok(tasks);
        }

        // Rechercher par date d'échéance
        @GetMapping("/due-date/{dueDate}")
        public ResponseEntity<List<TaskDto>> getTasksByDueDate(
                @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dueDate) {
            List<TaskDto> tasks = taskService.getTasksByDueDate(dueDate);
            return ResponseEntity.ok(tasks);
        }

        // Recherche avec filtres
        @GetMapping("/search")
        public ResponseEntity<List<TaskDto>> searchTasks(
                @RequestParam(required = false) TaskStatus status,
                @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dueDate,
                @RequestParam(required = false) String keyword) {
            List<TaskDto> tasks = taskService.searchTasks(status, dueDate, keyword);
            return ResponseEntity.ok(tasks);
        }

        // Rechercher par mot-clé
        @GetMapping("/keyword/{keyword}")
        public ResponseEntity<List<TaskDto>> searchTasksByKeyword(@PathVariable String keyword) {
            List<TaskDto> tasks = taskService.searchTasksByKeyword(keyword);
            return ResponseEntity.ok(tasks);
        }

        // Récupérer tous les statuts disponibles
        @GetMapping("/statuses")
        public ResponseEntity<TaskStatus[]> getAllStatuses() {
            return ResponseEntity.ok(TaskStatus.values());
        }
    }