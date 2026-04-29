package supadev.example.MBSTU_StudySync.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import supadev.example.MBSTU_StudySync.model.ProfilePictureUpload;
import supadev.example.MBSTU_StudySync.repo.ProfilePictureUploadRepository;

import java.io.IOException;
import java.util.Optional;
import java.util.UUID;
import java.io.InputStream;

@Service
public class ProfilePictureUploadService {

	private final S3Client s3Client;
	private final ProfilePictureUploadRepository repository;

	@Value("${cloud.aws.s3.bucket}")
	private String bucketName;

	public ProfilePictureUploadService(S3Client s3Client, ProfilePictureUploadRepository repository) {
		this.s3Client = s3Client;
		this.repository = repository;
	}

	public ProfilePictureUpload uploadFile(MultipartFile file, String id) throws IOException {
		if (repository.existsById(id)) {
			throw new IllegalArgumentException("Profile picture with id '" + id + "' already exists.");
		}

		String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

		PutObjectRequest putObjectRequest = PutObjectRequest.builder()
				.bucket(bucketName)
				.key(key)
				.build();

		s3Client.putObject(putObjectRequest, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));

		String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

		ProfilePictureUpload ppu = new ProfilePictureUpload();
		ppu.setId(id);
		ppu.setFilename(file.getOriginalFilename());
		ppu.setUrl(url);
		ppu.setSize(file.getSize());

		return repository.save(ppu);
	}

	public Optional<ProfilePictureUpload> getById(String id) {
		return repository.findById(id);
	}

	public ProfilePictureUpload updateFile(String id, MultipartFile file) {
		ProfilePictureUpload existing = repository.findById(id).orElseThrow(() -> new IllegalArgumentException("Profile picture with id '" + id + "' not found."));

		String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

		PutObjectRequest putObjectRequest = PutObjectRequest.builder()
				.bucket(bucketName)
				.key(key)
				.build();

		try {
			s3Client.putObject(putObjectRequest, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));
		} catch (IOException e) {
			throw new RuntimeException("Failed to upload file to S3", e);
		}

		String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

		existing.setFilename(file.getOriginalFilename());
		existing.setUrl(url);
		existing.setSize(file.getSize());

		return repository.save(existing);
	}

	public void deleteById(String id) {
		if (repository.existsById(id)) {
			repository.deleteById(id);
		} else {
			throw new IllegalArgumentException("Profile picture with id '" + id + "' not found.");
		}
	}

	// Overload to support servlet Part (InputStream) uploads
	public ProfilePictureUpload uploadFile(InputStream inputStream, String originalFilename, long size, String id) throws IOException {
		if (repository.existsById(id)) {
			throw new IllegalArgumentException("Profile picture with id '" + id + "' already exists.");
		}

		String key = UUID.randomUUID() + "_" + originalFilename;

		PutObjectRequest putObjectRequest = PutObjectRequest.builder()
				.bucket(bucketName)
				.key(key)
				.build();

		s3Client.putObject(putObjectRequest, software.amazon.awssdk.core.sync.RequestBody.fromInputStream(inputStream, size));

		String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

		ProfilePictureUpload ppu = new ProfilePictureUpload();
		ppu.setId(id);
		ppu.setFilename(originalFilename);
		ppu.setUrl(url);
		ppu.setSize(size);

		return repository.save(ppu);
	}
}
