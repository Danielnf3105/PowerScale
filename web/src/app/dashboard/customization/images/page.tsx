"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CUSTOM_IMAGES,
  getCustomImages,
  addCustomImage,
  getFolders,
  addFolder,
  DEFAULT_WORKSPACE,
} from "@/lib/mock-data";
import { NewFolderModal } from "@/components/images/new-folder-modal";

export default function CustomImagesPage() {
  const [isNewFolderOpen, setIsNewFolderOpen] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const images = getCustomImages(DEFAULT_WORKSPACE.id);
  const folders = getFolders(DEFAULT_WORKSPACE.id);
  const filteredImages = selectedFolder
    ? images.filter((img) => img.folderId === selectedFolder)
    : images.filter((img) => !img.folderId);

  const handleImageUpload = () => {
    // In a real app, this would handle file upload
    const imageUrl = `https://via.placeholder.com/400x300?text=Image+${images.length + 1}`;
    addCustomImage({
      workspaceId: DEFAULT_WORKSPACE.id,
      url: imageUrl,
      filename: `image-${Date.now()}.jpg`,
      tags: [],
      folderId: selectedFolder,
    });
    alert("Image uploaded (mock - placeholder URL used)");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Custom Images</h1>
          <p className="mt-1 text-sm text-gray-600">
            Upload your own images. AI selects images that fit naturally in context.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setIsNewFolderOpen(true)}>
            New Folder
          </Button>
          <Button onClick={handleImageUpload}>Upload Image</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900 mb-3">Folders</div>
            <div className="space-y-2">
              <button
                onClick={() => setSelectedFolder(null)}
                className={`w-full text-left rounded-lg p-3 text-sm ${
                  selectedFolder === null
                    ? "bg-purple-50 text-purple-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                All Images
              </button>
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => setSelectedFolder(folder.id)}
                  className={`w-full text-left rounded-lg p-3 text-sm ${
                    selectedFolder === folder.id
                      ? "bg-purple-50 text-purple-700 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {folder.name}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          {filteredImages.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-lg font-medium text-gray-900">No images found</div>
              <p className="mt-2 text-sm text-gray-600">
                Upload images to build your custom image library.
              </p>
              <div className="mt-6">
                <Button onClick={handleImageUpload}>Upload Image</Button>
              </div>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {filteredImages.map((image) => (
                <Card key={image.id} className="overflow-hidden">
                  <div className="aspect-video bg-gray-100 relative">
                    <img
                      src={image.url}
                      alt={image.filename}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {image.filename}
                    </div>
                    {image.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {image.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="rounded px-2 py-0.5 text-xs bg-gray-100 text-gray-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <NewFolderModal open={isNewFolderOpen} onClose={() => setIsNewFolderOpen(false)} />
    </div>
  );
}
