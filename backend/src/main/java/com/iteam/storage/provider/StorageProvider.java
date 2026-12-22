package com.iteam.storage.provider;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface StorageProvider {

    String save(MultipartFile file) throws IOException;

    Resource load(String key) throws IOException;

    void delete(String key) throws IOException;
}