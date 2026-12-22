package com.iteam.storage.service;

import com.iteam.auth.entity.User;
import com.iteam.auth.repository.UserRepository;
import com.iteam.storage.provider.StorageProvider;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
public class AvatarService {

    private final UserRepository userRepository;
    private final StorageProvider storageProvider;

    public AvatarService(
            UserRepository userRepository,
            StorageProvider storageProvider
    ) {
        this.userRepository = userRepository;
        this.storageProvider = storageProvider;
    }

    public String uploadAvatar(Long userId, MultipartFile file) throws IOException {
        User user = getUser(userId);
        validateFile(file);

        String oldAvatar = user.getAvatarUrl();
        String newAvatar = storageProvider.save(file);

        try {
            user.setAvatarUrl(newAvatar);
            userRepository.save(user);
        } catch (Exception exception) {
            storageProvider.delete(newAvatar);
            throw exception;
        }

        if (oldAvatar != null) {
            storageProvider.delete(oldAvatar);
        }

        return newAvatar;
    }

    public Resource getAvatar(Long userId) throws IOException {
        User user = getUser(userId);

        if (user.getAvatarUrl() == null) {
            throw new IllegalArgumentException("User has no avatar");
        }

        return storageProvider.load(user.getAvatarUrl());
    }

    public void deleteAvatar(Long userId) throws IOException {
        User user = getUser(userId);

        String avatar = user.getAvatarUrl();

        if (avatar == null) {
            return;
        }

        user.setAvatarUrl(null);
        userRepository.save(user);

        storageProvider.delete(avatar);
    }

    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException("File is too large");
        }

        String contentType = file.getContentType();

        if (contentType == null ||
                !contentType.equals("image/jpeg") &&
                        !contentType.equals("image/png") &&
                        !contentType.equals("image/webp")) {
            throw new IllegalArgumentException("Unsupported image format");
        }
    }

    public String getAvatarContentType(Long userId) {
        User user = getUser(userId);

        String avatar = user.getAvatarUrl();

        if (avatar == null) {
            throw new IllegalArgumentException("User has no avatar");
        }

        if (avatar.endsWith(".jpg")) return "image/jpeg";
        if (avatar.endsWith(".png")) return "image/png";
        if (avatar.endsWith(".webp")) return "image/webp";

        throw new IllegalArgumentException("Unsupported avatar format");
    }
}