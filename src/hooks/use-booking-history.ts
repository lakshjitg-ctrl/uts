'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Ticket } from '@/lib/types';

const STORAGE_KEY = 'utsBookingHistory';

export function useBookingHistory() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedTickets = localStorage.getItem(STORAGE_KEY);
      if (storedTickets) {
        setTickets(JSON.parse(storedTickets));
      }
    } catch (error) {
      console.error('Failed to load tickets from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const addTicket = useCallback((ticket: Ticket) => {
    try {
      setTickets((prevTickets) => {
        const newTickets = [ticket, ...prevTickets];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTickets));
        return newTickets;
      });
    } catch (error) {
      console.error('Failed to save ticket to localStorage', error);
    }
  }, []);
  
  const getTicketById = useCallback((id: string): Ticket | undefined => {
    return tickets.find(ticket => ticket.id === id);
  }, [tickets]);

  const deleteTicket = useCallback((id: string) => {
    try {
      setTickets((prevTickets) => {
        const newTickets = prevTickets.filter(ticket => ticket.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTickets));
        return newTickets;
      });
    } catch (error) {
      console.error('Failed to delete ticket from localStorage', error);
    }
  }, []);

  const clearHistory = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setTickets([]);
    } catch (error) {
      console.error('Failed to clear history from localStorage', error);
    }
  }, []);

  return { tickets, isLoaded, addTicket, getTicketById, deleteTicket, clearHistory };
}
