package com.iteam.storage.provider;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Component
public class LocalStorageProvider implements StorageProvider {

    private final Path storageDir;

    public LocalStorageProvider(
            @Value("${storage.avatar-dir:./uploads/avatars}") String storageDir
    ) {
        this.storageDir = Path.of(storageDir).toAbsolutePath().normalize();
    }

    @Override
    public String save(MultipartFile file) throws IOException {
        Files.createDirectories(storageDir);

        String extension = getExtension(file.getContentType());
        String filename = UUID.randomUUID() + extension;

        Path destination = storageDir.resolve(filename).normalize();

        file.transferTo(destination);

        return filename;
    }

    @Override
    public Resource load(String key) throws IOException {
        Path filePath = storageDir.resolve(key).normalize();

        if (!filePath.startsWith(storageDir) || !Files.exists(filePath)) {
            throw new IOException("Avatar not found");
        }

        return new UrlResource(filePath.toUri());
    }

    @Override
    public void delete(String key) throws IOException {
        Path filePath = storageDir.resolve(key).normalize();

        if (!filePath.startsWith(storageDir)) {
            throw new IOException("Invalid file path");
        }

        Files.deleteIfExists(filePath);
    }

    private String getExtension(String contentType) {
        if (contentType == null) {
            throw new IllegalArgumentException("File type is missing");
        }

        return switch (contentType) {
            case "image/jpeg" -> ".jpg";
            case "image/png" -> ".png";
            case "image/webp" -> ".webp";
            default -> throw new IllegalArgumentException("Unsupported image format");
        };
    }
}