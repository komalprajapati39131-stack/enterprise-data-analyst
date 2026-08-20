function DataSource() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Data Source
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Current dataset used by the Enterprise Data Analyst.
        </p>
      </div>

      <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h2 className="text-xl font-semibold text-slate-900">
          Active Dataset
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          The application is currently connected to the default
          business dataset.
        </p>

        <div className="mt-6 rounded-xl bg-slate-50 p-5">

          <div className="flex items-center gap-3">

            <span className="h-3 w-3 rounded-full bg-emerald-500" />

            <div>
              <p className="font-semibold text-slate-900">
                sales.csv
              </p>

              <p className="text-sm text-emerald-600">
                Connected
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DataSource;