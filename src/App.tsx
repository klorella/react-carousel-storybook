import Carousel from "./components/Carousel";

interface CarouselItem {
  id: number;
  content: string;
}

function App() {
  const carouselItems: CarouselItem[] = [
    { id: 1, content: 'Replace with your own content' },
    { id: 2, content: 'Replace with your own content' },
    { id: 3, content: 'Replace with your own content' },
    { id: 4, content: 'Replace with your own content' },
    { id: 5, content: 'Replace with your own content' },
    { id: 6, content: 'Replace with your own content' },
    { id: 7, content: 'Replace with your own content' },
    { id: 8, content: 'Replace with your own content' },
  ];

  return (
    <div className="content">
      <Carousel
        items={carouselItems}
        title="Title"
        description="Description"
        showArrows={true}
        arrowPosition="header"
        showIndicator={true}
        indicatorType="dots"
        showIndicatorArrows={true}
        showFade={true}
      //slidesPerView={{ xs: 1, sm: 2, md: 2.5, lg: 3, xl: 3.5, xxl: 4 }}
      //action={{ label: 'Show all', onClick: () => { console.log('Show all clicked'); } }}
      />
    </div>
  );
}

export default App;