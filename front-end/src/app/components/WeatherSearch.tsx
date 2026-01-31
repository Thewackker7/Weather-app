import { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { Search } from 'lucide-react';

interface WeatherSearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export function WeatherSearch({ onSearch, loading }: WeatherSearchProps) {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <InputGroup size="lg">
        <Form.Control
          type="text"
          placeholder="Enter city name (e.g., Dubai, London, New York)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={loading}
          className="shadow-sm"
        />
        <Button 
          variant="primary" 
          type="submit" 
          disabled={loading || !city.trim()}
          className="px-4"
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Searching...
            </>
          ) : (
            <>
              <Search size={20} className="me-2" />
              Search
            </>
          )}
        </Button>
      </InputGroup>
    </Form>
  );
}
