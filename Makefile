.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara2025 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara2025 demo

grafico:
	./bin/ara2025 grafico > assets/grafico.svg

serve:
	./bin/ara2025 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara2025 grafico > /tmp/ara2025-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2025-grafico-check.svg
	./bin/ara2025 demo > /dev/null
	./bin/ara2025 plan exemplo/routes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
