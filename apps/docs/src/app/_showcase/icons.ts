import {
  Home, Inbox, Tag, Users, Gauge, BadgePercent, Image as ImageIcon, Globe, BarChart3, Settings, Bell, Search, Plus, Minus, X, Check,
  ChevronDown, ChevronRight, ChevronLeft, ArrowUpRight, ArrowRight, Copy, Trash2, Pencil, Eye, EyeOff, Filter, SlidersHorizontal,
  ArrowUpDown, Download, Upload, RefreshCw, Link as LinkIcon, Ellipsis, CircleCheck, CircleAlert, TriangleAlert, Info, Clock,
  History, Calendar, CreditCard, Receipt, Truck, MapPin, Store, Package, ShoppingCart, ListFilter, Code as CodeIcon, Terminal,
  Mic, AudioLines, PanelRight, AtSign, Award, Bookmark, Box, Briefcase, Bug, Building, CheckCheck, Circle, CircleHelp,
  CirclePlus, CircleX, Clipboard, ClipboardCheck, ClipboardList, Cloud, CloudUpload, Command, Database, DollarSign, File, FileText,
  Folder, FolderOpen, Hash, Layers, LayoutDashboard, LayoutGrid, LifeBuoy, ListChecks, Loader, Lock, LogOut, Mail, MessageCircle,
  Monitor, Moon, MoreVertical, Percent, Phone, PieChart, Plug, Rocket, Save, Send, Share2, Shield, ShieldCheck, ShoppingBag,
  Sparkles, Star, Sun, ThumbsUp, Timer, User, UserPlus, Wallet, Warehouse, Wifi, Zap,
} from "lucide-react";
import type { ComponentType } from "react";

/** UI icons used across the system, at 16px with currentColor. */
export const lucideIcons: [string, ComponentType<{ className?: string }>][] = [
  ["home", Home], ["inbox", Inbox], ["tag", Tag], ["users", Users], ["gauge", Gauge], ["badge-percent", BadgePercent],
  ["image", ImageIcon], ["globe", Globe], ["bar-chart-3", BarChart3], ["settings", Settings], ["bell", Bell], ["search", Search],
  ["plus", Plus], ["minus", Minus], ["x", X], ["check", Check], ["chevron-down", ChevronDown], ["chevron-right", ChevronRight],
  ["chevron-left", ChevronLeft], ["arrow-up-right", ArrowUpRight], ["arrow-right", ArrowRight], ["copy", Copy], ["trash-2", Trash2],
  ["pencil", Pencil], ["eye", Eye], ["eye-off", EyeOff], ["filter", Filter], ["sliders-horizontal", SlidersHorizontal],
  ["arrow-up-down", ArrowUpDown], ["download", Download], ["upload", Upload], ["refresh-cw", RefreshCw], ["link", LinkIcon],
  ["ellipsis", Ellipsis], ["circle-check", CircleCheck], ["circle-alert", CircleAlert], ["triangle-alert", TriangleAlert],
  ["info", Info], ["clock", Clock], ["history", History], ["calendar", Calendar], ["credit-card", CreditCard], ["receipt", Receipt],
  ["truck", Truck], ["map-pin", MapPin], ["store", Store], ["package", Package], ["shopping-cart", ShoppingCart],
  ["list-filter", ListFilter], ["code", CodeIcon], ["terminal", Terminal], ["mic", Mic], ["audio-lines", AudioLines],
  
  ["panel-right", PanelRight],
  ["at-sign", AtSign], ["award", Award], ["bookmark", Bookmark], ["box", Box], ["briefcase", Briefcase], ["bug", Bug],
  ["building", Building], ["check-check", CheckCheck], ["circle", Circle], ["circle-help", CircleHelp], ["circle-plus", CirclePlus],
  ["circle-x", CircleX], ["clipboard", Clipboard], ["clipboard-check", ClipboardCheck], ["clipboard-list", ClipboardList],
  ["cloud", Cloud], ["cloud-upload", CloudUpload], ["command", Command], ["database", Database], ["dollar-sign", DollarSign],
  ["file", File], ["file-text", FileText], ["folder", Folder], ["folder-open", FolderOpen], ["hash", Hash], ["layers", Layers],
  ["layout-dashboard", LayoutDashboard], ["layout-grid", LayoutGrid], ["life-buoy", LifeBuoy], ["list-checks", ListChecks],
  ["loader", Loader], ["lock", Lock], ["log-out", LogOut], ["mail", Mail], ["message-circle", MessageCircle], ["monitor", Monitor],
  ["moon", Moon], ["more-vertical", MoreVertical], ["percent", Percent], ["phone", Phone], ["pie-chart", PieChart], ["plug", Plug],
  ["rocket", Rocket], ["save", Save], ["send", Send], ["share-2", Share2], ["shield", Shield], ["shield-check", ShieldCheck],
  ["shopping-bag", ShoppingBag], ["sparkles", Sparkles], ["star", Star], ["sun", Sun], ["thumbs-up", ThumbsUp], ["timer", Timer],
  ["user", User], ["user-plus", UserPlus], ["wallet", Wallet], ["warehouse", Warehouse], ["wifi", Wifi], ["zap", Zap],
];

/** Brand icons: PolarisIcon, ShopifyLogo, ShopifyWordmark. */
export const brandIconCount = 3;
export const iconCount = lucideIcons.length + brandIconCount;
