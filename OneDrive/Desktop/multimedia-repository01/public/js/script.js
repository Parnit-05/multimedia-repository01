// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    
    btn.classList.add('active');
    const tabName = btn.dataset.tab;
    document.getElementById(tabName).classList.add('active');
  });
});

// =================== PHOTOS ===================

document.getElementById('photoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData();
  formData.append('file', document.getElementById('photoFile').files[0]);
  formData.append('title', document.getElementById('photoTitle').value);
  formData.append('photographer', document.getElementById('photoPhotographer').value);
  formData.append('type', 'photos');
  
  try {
    const response = await fetch('/api/photos', {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      document.getElementById('photoForm').reset();
      loadPhotos();
    }
  } catch (error) {
    alert('Error uploading photo: ' + error);
  }
});

async function loadPhotos() {
  try {
    const response = await fetch('/api/photos');
    const photos = await response.json();
    const container = document.getElementById('photosList');
    
    if (photos.length === 0) {
      container.innerHTML = '<div class="empty-message">No photos uploaded yet</div>';
      return;
    }
    
    container.innerHTML = photos.map(photo => `
      <div class="media-card">
        <div class="media-preview">
          <img src="${photo.file_path}" alt="${photo.title}">
        </div>
        <div class="media-info">
          <h3>${photo.title}</h3>
          <p><strong>Photographer:</strong> ${photo.photographer}</p>
          <p><strong>Date:</strong> ${new Date(photo.upload_date).toLocaleDateString()}</p>
          <button class="delete-btn" onclick="deletePhoto(${photo.id})">Delete</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading photos:', error);
  }
}

async function deletePhoto(id) {
  if (confirm('Are you sure you want to delete this photo?')) {
    try {
      await fetch(`/api/photos/${id}`, { method: 'DELETE' });
      loadPhotos();
    } catch (error) {
      alert('Error deleting photo: ' + error);
    }
  }
}

// =================== VIDEOS ===================

document.getElementById('videoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData();
  formData.append('file', document.getElementById('videoFile').files[0]);
  formData.append('title', document.getElementById('videoTitle').value);
  formData.append('director', document.getElementById('videoDirector').value);
  formData.append('duration', document.getElementById('videoDuration').value);
  formData.append('genre', document.getElementById('videoGenre').value);
  formData.append('resolution', document.getElementById('videoResolution').value);
  formData.append('type', 'videos');
  
  try {
    const response = await fetch('/api/videos', {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      document.getElementById('videoForm').reset();
      loadVideos();
    }
  } catch (error) {
    alert('Error uploading video: ' + error);
  }
});

async function loadVideos() {
  try {
    const response = await fetch('/api/videos');
    const videos = await response.json();
    const container = document.getElementById('videosList');
    
    if (videos.length === 0) {
      container.innerHTML = '<div class="empty-message">No videos uploaded yet</div>';
      return;
    }
    
    container.innerHTML = videos.map(video => `
      <div class="media-card">
        <div class="media-preview">
          <video width="100%" height="100%" style="object-fit: cover;">
            <source src="${video.file_path}" type="video/mp4">
          </video>
        </div>
        <div class="media-info">
          <h3>${video.title}</h3>
          <p><strong>Director:</strong> ${video.director}</p>
          <p><strong>Genre:</strong> ${video.genre}</p>
          <p><strong>Duration:</strong> ${video.duration}</p>
          <p><strong>Resolution:</strong> ${video.resolution}</p>
          <button class="delete-btn" onclick="deleteVideo(${video.id})">Delete</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading videos:', error);
  }
}

async function deleteVideo(id) {
  if (confirm('Are you sure you want to delete this video?')) {
    try {
      await fetch(`/api/videos/${id}`, { method: 'DELETE' });
      loadVideos();
    } catch (error) {
      alert('Error deleting video: ' + error);
    }
  }
}

// =================== MUSIC ===================

document.getElementById('musicForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData();
  formData.append('file', document.getElementById('musicFile').files[0]);
  formData.append('title', document.getElementById('musicTitle').value);
  formData.append('artist', document.getElementById('musicArtist').value);
  formData.append('album', document.getElementById('musicAlbum').value);
  formData.append('genre', document.getElementById('musicGenre').value);
  formData.append('duration', document.getElementById('musicDuration').value);
  formData.append('release_year', document.getElementById('musicYear').value);
  formData.append('type', 'music');
  
  try {
    const response = await fetch('/api/music', {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      document.getElementById('musicForm').reset();
      loadMusic();
    }
  } catch (error) {
    alert('Error uploading music: ' + error);
  }
});

async function loadMusic() {
  try {
    const response = await fetch('/api/music');
    const songs = await response.json();
    const container = document.getElementById('musicList');
    
    if (songs.length === 0) {
      container.innerHTML = '<div class="empty-message">No music uploaded yet</div>';
      return;
    }
    
    container.innerHTML = songs.map(song => `
      <div class="media-card">
        <div class="media-preview">
          <audio width="100%" height="100%" controls style="width: 100%;">
            <source src="${song.file_path}" type="audio/mpeg">
          </audio>
        </div>
        <div class="media-info">
          <h3>${song.title}</h3>
          <p><strong>Artist:</strong> ${song.artist}</p>
          <p><strong>Album:</strong> ${song.album}</p>
          <p><strong>Genre:</strong> ${song.genre}</p>
          <p><strong>Year:</strong> ${song.release_year}</p>
          <button class="delete-btn" onclick="deleteMusic(${song.id})">Delete</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading music:', error);
  }
}

async function deleteMusic(id) {
  if (confirm('Are you sure you want to delete this music?')) {
    try {
      await fetch(`/api/music/${id}`, { method: 'DELETE' });
      loadMusic();
    } catch (error) {
      alert('Error deleting music: ' + error);
    }
  }
}

// Load initial data
loadPhotos();
loadVideos();
loadMusic();