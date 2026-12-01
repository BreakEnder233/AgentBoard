import { mountBoardApp } from './boardApp';
import { WebBoardTransport } from './transport';

mountBoardApp(new WebBoardTransport());
