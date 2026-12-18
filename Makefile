.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1413 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1413 demo

grafico:
	./bin/ara1413 grafico > assets/grafico.svg

serve:
	./bin/ara1413 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1413 grafico > /tmp/ara1413-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1413-grafico-check.svg
	./bin/ara1413 demo > /dev/null
	./bin/ara1413 catalog exemplo/filtros.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
