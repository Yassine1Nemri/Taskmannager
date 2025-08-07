package com.taskmanager.mapper;

import com.taskmanager.dto.TaskDto;
import com.taskmanager.entity.Task;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface TaskMapper {
    
    TaskMapper INSTANCE = Mappers.getMapper(TaskMapper.class);
    
    @Mapping(target = "id", ignore = true)
    Task toEntity(TaskDto taskDto);
    
    TaskDto toDto(Task task);
} 