from app import create_app


def main():
    app = create_app()
    # Corre en el puerto 5001 para no chocar con tu editor en el 5000
    app.run(host='127.0.0.1', port=5001, debug=False)


if __name__ == '__main__':
    main()
