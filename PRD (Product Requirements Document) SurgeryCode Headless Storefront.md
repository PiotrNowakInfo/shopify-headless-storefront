# Product Requirements Document

## SurgeryCode Headless Storefront

## 1. Cel

Stworzenie nowoczesnego sklepu e-commerce w architekturze headless:

- frontend: React storefront
- backend: Shopify jako silnik ecommerce i checkout

Cele produktu:

- pokazanie praktycznej integracji React + Shopify Storefront API
- stworzenie portfolio-ready aplikacji ecommerce
- oddzielenie warstwy prezentacji od warstwy sprzedażowej Shopify
- zbudowanie projektu, który można rozwijać o kolejne funkcje

## 2. Typ produktu

To jest aplikacja `headless commerce`.

Frontend odpowiada za:

- UI
- UX
- routing
- renderowanie produktów
- koszyk i interakcje

Shopify odpowiada za:

- dane produktowe
- warianty
- checkout
- podstawową logikę ecommerce po stronie platformy

## 3. Użytkownicy

### Klient końcowy

- przegląda listę produktów
- wchodzi na stronę produktu
- dodaje produkt do koszyka
- przechodzi do checkout

### Developer

- rozwija frontend
- integruje projekt z Shopify
- rozwija logikę koszyka i warstwę API

## 4. Główne user stories

### Dla klienta

- jako użytkownik chcę przeglądać produkty
- jako użytkownik chcę zobaczyć szczegóły produktu
- jako użytkownik chcę wybrać wariant produktu
- jako użytkownik chcę dodać produkt do koszyka
- jako użytkownik chcę zmieniać ilość produktów w koszyku
- jako użytkownik chcę usunąć produkt z koszyka
- jako użytkownik chcę przejść do checkout Shopify

### Dla developera

- jako developer chcę mieć czytelną strukturę projektu
- jako developer chcę mieć wspólną warstwę komunikacji z Shopify
- jako developer chcę mieć tryb demo bez aktywnej konfiguracji Shopify

## 5. Zakres

### In Scope

- lista produktów
- strona produktu po `handle`
- cart drawer
- cart page
- integracja z Shopify Storefront API
- redirect do Shopify checkout
- demo mode z mock data
- responsywny interfejs

### Out of Scope

- panel administracyjny
- własny backend
- własny system płatności
- zarządzanie katalogiem produktów poza Shopify
- CMS contentowy

## 6. Funkcje produktu

### Lista produktów

- pobieranie produktów z Shopify
- fallback do lokalnych mocków
- renderowanie kart produktowych
- pokazanie ceny, nazwy i zdjęcia

### Strona produktu

- ładowanie produktu po `handle`
- pokazanie opisu, zdjęcia i wariantów
- możliwość dodania wybranego wariantu do koszyka

### Koszyk

- dodawanie produktów
- aktualizacja ilości
- usuwanie linii koszyka
- pokazywanie subtotal i total quantity

### Checkout

- generowanie checkout URL
- przejście do checkout Shopify

## 7. Architektura techniczna

Stack:

- React
- TypeScript
- Vite
- React Router
- Chakra UI
- Shopify Storefront API

Struktura logiczna:

- `src/pages` = widoki
- `src/components` = komponenty UI
- `src/hooks` = logika pobierania danych
- `src/context` = globalny stan koszyka
- `src/lib` = integracja z Shopify
- `src/types` = kontrakty danych
- `src/utils` = funkcje pomocnicze

## 8. Integracja z Shopify

Projekt korzysta ze zmiennych środowiskowych:

- `VITE_SHOPIFY_STORE_DOMAIN`
- `VITE_SHOPIFY_STOREFRONT_TOKEN`
- `VITE_SHOPIFY_API_VERSION`

Projekt ma wspólną warstwę komunikacji z API:

- jeden centralny `shopifyFetch`
- osobne funkcje domenowe do produktów i koszyka
- normalizacja danych z formatu GraphQL do formatu wygodnego dla UI

## 9. Demo Mode

Jeśli zmienne Shopify nie są ustawione:

- aplikacja nadal działa
- produkty są ładowane z mock data
- koszyk działa lokalnie
- projekt można rozwijać i prezentować bez aktywnego sklepu

To jest wymaganie krytyczne dla developmentu i portfolio.

## 10. Wymagania niefunkcjonalne

### Performance

- szybkie ładowanie widoków
- ograniczona liczba requestów
- brak ciężkich i niepotrzebnych zależności

### Maintainability

- czysty podział odpowiedzialności
- łatwość rozbudowy o kolejne features
- czytelny TypeScript

### Accessibility

- semantyczny HTML
- klikalne elementy dostępne z klawiatury
- sensowne aria labels tam, gdzie potrzeba

### Responsiveness

- aplikacja działa poprawnie na mobile i desktop

## 11. Edge Cases

- brak produktów
- błędy API
- brak połączenia z internetem
- brak wariantów
- pusty koszyk
- niepoprawny `handle`
- brak konfiguracji Shopify

## 12. Testowanie

Minimalnie należy sprawdzić:

- ładowanie listy produktów
- przejście na stronę produktu
- dodanie do koszyka
- zmianę ilości w koszyku
- usunięcie produktu z koszyka
- przejście do checkout
- działanie demo mode

## 13. MVP

MVP obejmuje:

- listę produktów
- produkt detail page
- koszyk
- checkout redirect
- działający demo mode
- czytelny i responsywny UI

## 14. Definition of Done

Produkt uznajemy za gotowy, gdy:

- produkty renderują się poprawnie
- strona produktu działa po `handle`
- koszyk działa poprawnie
- checkout redirect działa
- demo mode działa bez błędów
- aplikacja buildzi się produkcyjnie
- UI jest responsywny

## 15. Następne kroki rozwoju

Po wersji bazowej można rozwijać:

- filtrowanie i sortowanie
- search
- featured collections
- wishlist
- testy automatyczne
- lepsze SEO i metadata
- rozbudowane case study dla portfolio
