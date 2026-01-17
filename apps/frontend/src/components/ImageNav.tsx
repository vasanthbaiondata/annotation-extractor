import { useState, ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronLeft, ChevronRight, Grid3x3, List, Menu } from "lucide-react";

type BadgeProps = {
  children: ReactNode;
  variant?: "secondary" | "outline";
  className?: string;
};

const Badge = ({ children, variant, className }: BadgeProps) => {
  const base = "inline-flex items-center px-2 py-0.5 text-xs rounded";
  const variantClass =
    variant === "secondary"
      ? "bg-gray-100 text-gray-800"
      : variant === "outline"
      ? "border border-gray-200 text-gray-700"
      : "bg-gray-100 text-gray-800";
  return <span className={`${base} ${variantClass} ${className ?? ""}`.trim()}>{children}</span>;
};

interface ImagePage {
  id: string;
  imageUrl: string;
  pageNumber: number;
  tags?: string[];
  content?: string;
}

interface ImageNavProps {
  images: ImagePage[];
  onPageSelect?: (pageNumber: number) => void;
}

export default function ImageNav({ images, onPageSelect }: ImageNavProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [selectedImage, setSelectedImage] = useState<ImagePage | null>(null);

  const currentImage = images[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
    onPageSelect?.(images[index].pageNumber);
  };

  if (!images.length) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No images available
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Page {currentIndex + 1}</h2>
          <Badge variant="secondary">
            {currentIndex + 1} of {images.length}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Tabs */}
          <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="carousel" className="text-xs">
                <Grid3x3 className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="grid" className="text-xs">
                <List className="w-4 h-4" />
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Mobile Drawer */}
          <Drawer>
            <DrawerTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="w-4 h-4" />
              </Button>
            </DrawerTrigger>
            <DrawerContent>
              <div className="p-4">
                <h3 className="font-semibold mb-4">Image Gallery</h3>
                <ScrollArea className="h-64">
                  <div className="grid grid-cols-3 gap-2">
                    {images.map((img, idx) => (
                      <div key={img.id} className="aspect-square cursor-pointer">
                        <img
                          src={img.imageUrl}
                          alt={`Page ${img.pageNumber}`}
                          className={`w-full h-full object-cover rounded border-2 ${
                            idx === currentIndex
                              ? "border-blue-500"
                              : "border-gray-200"
                          }`}
                          onClick={() => {
                            handleThumbnailClick(idx);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <DrawerClose asChild>
                  <Button className="w-full mt-4">Close</Button>
                </DrawerClose>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {viewMode === "carousel" && (
          <div className="flex-1 flex flex-col">
            {/* Carousel */}
            <div className="flex-1 flex items-center justify-center p-4">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer max-w-full max-h-full">
                    <img
                      src={currentImage.imageUrl}
                      alt={`Page ${currentImage.pageNumber}`}
                      className="max-w-full max-h-full object-contain rounded"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <img
                    src={currentImage.imageUrl}
                    alt={`Page ${currentImage.pageNumber} - Full`}
                    className="w-full h-auto"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between p-4 border-t">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevious}
                disabled={images.length <= 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <div className="text-sm text-gray-600">
                Page {currentIndex + 1} / {images.length}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                disabled={images.length <= 1}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {viewMode === "grid" && (
          <ScrollArea className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
              {images.map((img, idx) => (
                <div
                  key={img.id}
                  className="flex flex-col gap-2 cursor-pointer"
                  onClick={() => handleThumbnailClick(idx)}
                >
                  <div
                    className={`aspect-square rounded border-2 overflow-hidden ${
                      idx === currentIndex
                        ? "border-blue-500 ring-2 ring-blue-300"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={img.imageUrl}
                      alt={`Page ${img.pageNumber}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium">
                      Page {img.pageNumber}
                    </span>
                  </div>
                  {img.tags && (
                    <div className="flex gap-1 flex-wrap">
                      {img.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}