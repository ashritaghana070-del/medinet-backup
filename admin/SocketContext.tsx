import { io, Socket } from 'socket.io-client';
import { useEffect } from 'react';

// Define the type for the Socket instance
interface SocketInstance extends Socket {}

// Define props if this is a React component (optional, depending on usage)
interface SocketConnectionProps {
  token: string | null; // JWT token, null if not authenticated
}

const SocketConnection: React.FC<SocketConnectionProps> = ({ token }) => {
  useEffect(() => {
    // Initialize Socket.IO client
    const socket: SocketInstance = io('http://localhost:4000', {
      withCredentials: true,
      extraHeaders: {
        Authorization: token ? `Bearer ${token}` : '', // Handle null/undefined token
      },
    });

    // Handle connect event
    socket.on('connect', () => {
      console.log('Connected to Socket.IO server');
    });

    // Handle disconnect event
    socket.on('disconnect', () => {
      console.log('Disconnected from Socket.IO server');
    });

    // Cleanup on component unmount
    return () => {
      socket.disconnect();
      console.log('Socket.IO client disconnected');
    };
  }, [token]); // Re-run effect if token changes

  return null; // This component doesn't render anything
};

export default SocketConnection;