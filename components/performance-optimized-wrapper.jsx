"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

// Intersection Observer hook for lazy loading
export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [hasIntersected, options]);

  return { elementRef, isIntersecting, hasIntersected };
}

// Lazy loading wrapper component
export function LazyLoadWrapper({ 
  children, 
  fallback = <Skeleton className="h-32 w-full" />, 
  className = "",
  once = true 
}) {
  const { elementRef, hasIntersected } = useIntersectionObserver();
  
  return (
    <div ref={elementRef} className={className}>
      {(hasIntersected || !once) ? children : fallback}
    </div>
  );
}

// Data caching hook
export function useDataCache(key, fetcher, options = {}) {
  const { 
    ttl = 5 * 60 * 1000, // 5 minutes default
    staleWhileRevalidate = true 
  } = options;
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const cacheRef = useRef(new Map());

  const getCachedData = (cacheKey) => {
    const cached = cacheRef.current.get(cacheKey);
    if (!cached) return null;
    
    const isExpired = Date.now() - cached.timestamp > ttl;
    return { ...cached, isExpired };
  };

  const setCachedData = (cacheKey, newData) => {
    cacheRef.current.set(cacheKey, {
      data: newData,
      timestamp: Date.now()
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cached = getCachedData(key);
        
        if (cached && !cached.isExpired) {
          setData(cached.data);
          setLoading(false);
          return;
        }

        if (cached && cached.isExpired && staleWhileRevalidate) {
          setData(cached.data); // Show stale data immediately
          setLoading(false);
        }

        const result = await fetcher();
        setData(result);
        setCachedData(key, result);
        setError(null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [key, fetcher, ttl, staleWhileRevalidate]);

  const invalidateCache = () => {
    cacheRef.current.delete(key);
  };

  const refetch = () => {
    setLoading(true);
    invalidateCache();
  };

  return { data, loading, error, refetch, invalidateCache };
}

// Pagination hook
export function usePagination(data = [], itemsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1);
  
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const nextPage = () => {
    if (hasNextPage) setCurrentPage(prev => prev + 1);
  };

  const prevPage = () => {
    if (hasPrevPage) setCurrentPage(prev => prev - 1);
  };

  const reset = () => {
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    hasNextPage,
    hasPrevPage,
    paginatedData,
    goToPage,
    nextPage,
    prevPage,
    reset,
    totalItems: data.length
  };
}

// Virtual scrolling hook for large lists
export function useVirtualScroll(items, itemHeight, containerHeight) {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  );

  const visibleItems = items.slice(visibleStart, visibleEnd).map((item, index) => ({
    ...item,
    index: visibleStart + index
  }));

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleStart * itemHeight;

  return {
    visibleItems,
    totalHeight,
    offsetY,
    setScrollTop
  };
}

// Progressive loading component
export function ProgressiveLoader({ 
  stages = [], 
  onStageComplete,
  className = "" 
}) {
  const [currentStage, setCurrentStage] = useState(0);
  const [completedStages, setCompletedStages] = useState(new Set());

  useEffect(() => {
    if (currentStage < stages.length) {
      const timer = setTimeout(() => {
        setCompletedStages(prev => new Set([...prev, currentStage]));
        if (onStageComplete) {
          onStageComplete(currentStage, stages[currentStage]);
        }
        setCurrentStage(prev => prev + 1);
      }, stages[currentStage]?.delay || 100);

      return () => clearTimeout(timer);
    }
  }, [currentStage, stages, onStageComplete]);

  return (
    <div className={className}>
      {stages.map((stage, index) => (
        <div key={index} className="mb-4">
          {completedStages.has(index) ? (
            stage.component
          ) : index === currentStage ? (
            stage.skeleton || <Skeleton className="h-20 w-full" />
          ) : null}
        </div>
      ))}
    </div>
  );
}

// Debounced search hook
export function useDebouncedSearch(searchTerm, delay = 300) {
  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);

    return () => clearTimeout(timer);
  }, [searchTerm, delay]);

  return debouncedTerm;
}

// Memory usage monitor (development only)
export function useMemoryMonitor() {
  const [memoryInfo, setMemoryInfo] = useState(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;
    
    const updateMemoryInfo = () => {
      if (performance.memory) {
        setMemoryInfo({
          used: Math.round(performance.memory.usedJSHeapSize / 1048576),
          total: Math.round(performance.memory.totalJSHeapSize / 1048576),
          limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576)
        });
      }
    };

    updateMemoryInfo();
    const interval = setInterval(updateMemoryInfo, 5000);

    return () => clearInterval(interval);
  }, []);

  return memoryInfo;
}
